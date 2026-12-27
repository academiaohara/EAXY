import type { Doubt, DoubtAnchor, DoubtNote, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Máquinas Eléctricas: dudas de alumno de cada ejercicio del cuaderno `me4-ejercicios`, que son los problemas
 * de Generadores II de los apuntes de la asignatura (`src/components/lesson/notebook/ejercicios/uni-me/GeneradoresIIApuntes.tsx`).
 * Una entrada por ejercicio, con `index` desde 0 en el orden del cuaderno y los pasos contados desde 1. Cómo se escriben:
 * `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Grado en Ingeniería; Máquinas Eléctricas";

function paso(say: string, tex?: string, note?: DoubtNote): DoubtStep {
  return { say, ...(tex ? { tex } : {}), ...(note ? { note } : {}) };
}

function duda(id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt {
  return { id: `me4-${id}`, question, steps, result: { say: result, ...(resultTex ? { tex: resultTex } : {}) } };
}

function ejercicio(index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts {
  return {
    id: `me4-${slug}`,
    setId: "me4-ejercicios",
    index,
    course: COURSE,
    sections: sections.map(([at, doubt]) => ({ at, doubts: [doubt] })),
  };
}

const KIRCHHOFF = r`\underline{E}_0 = \underline{U} + jX_s\,\underline{I}`;
const PDELTA = r`P = \frac{E_0\,U}{X}\sin\delta`;
const QDELTA = r`Q = \frac{E_0\,U\cos\delta - U^2}{X}`;
const EMAX = r`E_{0\,max} = |1 + jX_s\cdot 1\angle{-\varphi_n}|`;
const CUADRADO = r`E_0^2 = (1 + X_s\sin\varphi)^2 + (X_s\cos\varphi)^2`;
const PUNIDAD = r`x = \frac{X}{X_{base}}`;
const N1 = r`n_1 = \frac{60f}{p}`;
const PCU2 = r`P_{cu2} = P_{mi}\,\frac{n_2}{n}`;
const DFIG = r`P_{red} = P_1 - P_{RSC} = (1 - s)\,P_1`;
const LAMBDA = r`\lambda = \frac{\omega_T\,R}{v}`;

export const DUDAS_UNI_ME4: ExerciseDoubts[] = [
  // ── Propuesto D.1 ─────────────────────────────────────────────────────
  ejercicio(0, "ap-prop-d1", [
    ["enunciado", duda("ap-pd1-red", "¿Qué supone una red de potencia infinita?", [
      paso("Tomamos su tensión y su frecuencia como fijas, pase lo que pase en el alternador.", r`U = 1\angle 0^\circ\ \text{pu}`),
      paso("Usamos esa tensión como referencia de ángulos.", KIRCHHOFF),
    ], "El alternador solo decide cuánta activa y reactiva entrega.")],
    [1, duda("ap-pd1-pu", "¿Por qué la corriente sale 0,5 por unidad?", [
      paso("Calculamos la corriente nominal con la potencia y la tensión de línea.", r`I_n = \frac{S_n}{\sqrt3\,U_n}`),
      paso("Dividimos la corriente real entre la nominal.", r`\frac{770}{1\,539{,}6} \approx 0{,}5`),
    ], "Funciona a media corriente.")],
    [2, duda("ap-pd1-signo", "¿Por qué hay dos puntos posibles?", [
      paso("Sabemos la aparente y la activa, y sacamos el seno con una raíz.", r`\sin\varphi = \pm\sqrt{1 - \cos^2\varphi}`),
      paso("Vemos que la raíz admite los dos signos: ceder o absorber reactiva.", r`Q = \pm 0{,}3`),
    ], "El enunciado no dice cuál de los dos es.")],
    [3, duda("ap-pd1-retraso", "¿Por qué el ángulo de la corriente es negativo al ceder?", [
      paso("Recordamos que ceder reactiva es comportarse como una carga inductiva vista desde la red.", r`\varphi > 0\ \text{inductivo}`),
      paso("Ponemos la corriente retrasada respecto a la tensión.", r`\underline{I} = I\angle{-\varphi}`),
    ], "Por eso escribimos 0,5 con menos 36,9 grados.")],
    [4, duda("ap-pd1-sub", "¿Por qué absorbiendo la excitación es menor que 1?", [
      paso("Ponemos la corriente adelantada y sumamos la caída.", r`1 + j\,0{,}75\angle 36{,}9^\circ = 0{,}55 + j\,0{,}6`),
      paso("Vemos que la caída tiene parte real negativa y acorta el fasor.", r`|0{,}55 + j\,0{,}6| \approx 0{,}81`),
    ], "Está subexcitado.")],
    [5, duda("ap-pd1-pcte", "¿Por qué la corriente baja a 0,4?", [
      paso("Mantenemos la potencia del eje, que es la activa sin pérdidas.", r`P = U\,I\cos\varphi = 0{,}4`),
      paso("Ponemos el factor de potencia a 1 y despejamos.", r`I = \frac{0{,}4}{1\cdot 1}`),
    ], "Sin reactiva, solo queda la corriente activa.")],
    [6, duda("ap-pd1-e0", "¿Por qué la caída va en vertical?", [
      paso("Ponemos la corriente en fase con la tensión.", r`\underline{I} = 0{,}4\angle 0^\circ`),
      paso("Multiplicamos por j, que gira noventa grados.", r`j\,1{,}5\cdot 0{,}4 = j\,0{,}6`),
    ], "E0 es la hipotenusa de 1 y 0,6.")],
    [7, duda("ap-pd1-desde", "¿Por qué se parte del punto de 0,81 y no del de 1,57?", [
      paso("Comparamos las dos excitaciones con la que da factor de potencia 1.", r`0{,}81 < 1{,}166 < 1{,}57`),
      paso("Vemos que solo desde 0,81 hay que aumentarla, como dice el enunciado.", r`\frac{1{,}166 - 0{,}814}{0{,}814}`),
    ], "Desde 1,57 habría que bajarla.")],
    ["resultado", duda("ap-pd1-res", "¿Qué pasa con la corriente al subir la excitación?", [
      paso("Seguimos la curva en V a potencia constante.", r`I_{min}\ \text{con}\ \cos\varphi = 1`),
      paso("Vemos que la corriente pasa de 0,5 a 0,4, su mínimo.", r`0{,}5 \to 0{,}4`),
    ], "Con factor de potencia 1 la corriente es la mínima para esa potencia.")],
  ]),

  // ── Clase D.1 ─────────────────────────────────────────────────────────
  ejercicio(1, "ap-clase-d1", [
    ["enunciado", duda("ap-d1-limites", "¿Qué son los límites del inducido y del inductor?", [
      paso("Recordamos que el inducido no admite más corriente que la nominal.", r`I \le 1`),
      paso("Recordamos que el inductor no admite más excitación que la del punto nominal.", r`E_0 \le E_{0\,max}`),
    ], "El diagrama de capacidad junta los dos límites.")],
    [1, duda("ap-d1-pu", "¿Por qué la corriente coincide con la aparente?", [
      paso("Escribimos la aparente en por unidad.", r`S = U\,I`),
      paso("Ponemos la tensión de la red a 1.", r`S = 1\cdot I`),
    ], "Con la red a 1 por unidad, S e I valen lo mismo.")],
    [2, duda("ap-d1-ind", "¿Por qué es inductivo si cede reactiva?", [
      paso("Miramos el generador como si la red fuera su carga.", r`Q > 0\ \text{hacia la red}`),
      paso("Recordamos que una carga que consume reactiva es inductiva.", r`\cos\varphi\ \text{inductivo}`),
    ], "Ceder reactiva equivale a alimentar una carga inductiva.")],
    [3, duda("ap-d1-kirch", "¿De dónde sale la ecuación de E0?", [
      paso("Recorremos la malla desde E0 hasta la red.", KIRCHHOFF),
      paso("Sustituimos la corriente con su ángulo.", r`1 + j\,1{,}3\cdot 0{,}8\angle{-36{,}9^\circ}`),
    ], "Sale 1,82 por unidad, sobreexcitado.")],
    [4, duda("ap-d1-cap", "¿Por qué cambia tanto E0 al absorber?", [
      paso("Giramos la corriente al otro lado de la tensión.", r`\underline{I} = 0{,}8\angle 36{,}9^\circ`),
      paso("Vemos que la caída ahora resta en la dirección de la tensión.", r`1 - 0{,}624 + j\,0{,}832`),
    ], "La excitación baja hasta 0,91.")],
    [5, duda("ap-d1-emax", "¿Por qué E0 máxima es la del punto nominal?", [
      paso("Recordamos que el inductor se dimensiona para dar la corriente nominal con el factor de potencia nominal.", EMAX),
      paso("Sustituimos 1,3 y 36,9 grados.", r`|1 + j\,1{,}3\angle{-36{,}9^\circ}| \approx 2{,}06`),
    ], "Más excitación calentaría el rotor.")],
    [6, duda("ap-d1-q170", "¿Por qué probamos primero con corriente nominal?", [
      paso("Buscamos la reactiva más grande, que llega con la corriente más grande.", r`Q = \sqrt{S^2 - P^2}`),
      paso("Ponemos la aparente a 1, el límite del inducido.", r`\sqrt{1 - 0{,}85^2}`),
    ], "Luego hay que comprobar el otro límite.")],
    [7, duda("ap-d1-comprueba", "¿Qué comprobamos con 2,01?", [
      paso("Calculamos la excitación que pide ese punto.", r`|1 + j\,1{,}3\angle{-31{,}8^\circ}| \approx 2{,}01`),
      paso("Comparamos con la máxima que admite el rotor.", r`2{,}01 < 2{,}06`),
    ], "Cabe: manda el límite del inducido.")],
    [8, duda("ap-d1-q100", "¿Por qué con menos potencia no vale la corriente nominal?", [
      paso("Calculamos la excitación con corriente nominal y 100 MW.", r`|1 + j\,1{,}3\angle{-60^\circ}| \approx 2{,}22`),
      paso("Vemos que pasa de la máxima.", r`2{,}22 > 2{,}06`),
    ], "A poca potencia y mucha reactiva manda el inductor.")],
    [9, duda("ap-d1-delta", "¿De dónde sale la fórmula de la potencia?", [
      paso("Proyectamos E0 en perpendicular a la tensión.", r`X_s\,I\cos\varphi = E_0\sin\delta`),
      paso("Multiplicamos por U y dividimos entre Xs.", PDELTA),
    ], "Con E0 fija, el ángulo sale de la potencia.")],
    [10, duda("ap-d1-q", "¿De dónde sale la fórmula de la reactiva?", [
      paso("Proyectamos E0 sobre la dirección de la tensión.", r`E_0\cos\delta = U + X_s\,I\sin\varphi`),
      paso("Despejamos y multiplicamos por U.", QDELTA),
    ], "Sale 0,73 por unidad, menos que con 170 MW sin límite de corriente.")],
    ["resultado", duda("ap-d1-res", "¿Por qué con 100 MW se puede dar más reactiva que con 170?", [
      paso("Comparamos las dos reactivas máximas.", r`0{,}73 > 0{,}53`),
      paso("Vemos que con menos activa queda más corriente libre para la reactiva.", r`Q = \sqrt{S^2 - P^2}`),
    ], "Aunque ahora manda el inductor, sigue quedando margen.")],
  ]),

  // ── Clase D.5 ─────────────────────────────────────────────────────────
  ejercicio(2, "ap-clase-d5", [
    ["enunciado", duda("ap-d5-pmax", "¿Cuándo da la máxima potencia activa?", [
      paso("Buscamos la mayor P con la corriente limitada a la nominal.", r`P = U\,I\cos\varphi`),
      paso("Ponemos corriente nominal y factor de potencia 1.", r`P_{max} = 1`),
    ], "Ese es el punto donde la excitación vale 1,7.")],
    [1, duda("ap-d5-xs", "¿Por qué sale un triángulo rectángulo?", [
      paso("Ponemos la corriente en fase con la tensión.", r`jX_s\,I \perp U`),
      paso("Aplicamos Pitágoras.", r`E_0^2 = 1 + X_s^2`),
    ], "Despejamos Xs de 1,7 al cuadrado menos 1.")],
    [2, duda("ap-d5-emax", "¿Por qué E0 máxima no es 1,7?", [
      paso("Recordamos que la excitación máxima es la del punto nominal, con 0,8.", EMAX),
      paso("Comparamos con la de factor de potencia 1.", r`2{,}13 > 1{,}7`),
    ], "Con factor de potencia 1 la excitación necesaria es menor.")],
    [3, duda("ap-d5-cos0", "¿Por qué con coseno 0 se suman en línea recta?", [
      paso("Ponemos la corriente a noventa grados de la tensión.", r`\underline{I} = I\angle{-90^\circ}`),
      paso("Multiplicamos por j: la caída queda en fase con la tensión.", r`jX_s\,I\angle{-90^\circ} = X_s\,I`),
    ], "E0 es la tensión más la caída.")],
    [4, duda("ap-d5-q", "¿Por qué no llega a la corriente nominal?", [
      paso("Comparamos la corriente con la nominal.", r`0{,}82 < 1`),
      paso("Vemos que la excitación ya está al máximo.", r`E_0 = E_{0\,max}`),
    ], "Manda el inductor.")],
    ["resultado", duda("ap-d5-res", "¿Cuántos kvar son 0,82 por unidad?", [
      paso("Multiplicamos por la potencia base.", r`0{,}82\cdot 900`),
      paso("Redondeamos.", r`\approx 740\ \text{kvar}`),
    ], "Con 2,13 por unidad de excitación.")],
  ]),

  // ── Propuesto D.4 ─────────────────────────────────────────────────────
  ejercicio(3, "ap-prop-d4", [
    ["enunciado", duda("ap-pd4-elegir", "¿Qué hay que elegir?", [
      paso("Buscamos la potencia aparente nominal y el factor de potencia nominal.", r`S_n,\ \cos\varphi_n`),
      paso("Vemos que los dos puntos pedidos deben caber dentro de los límites.", r`I \le 1,\ E_0 \le E_{0\,max}`),
    ], "La placa sale de los dos requisitos.")],
    [1, duda("ap-pd4-sn", "¿Por qué la potencia nominal es 25 MVA?", [
      paso("Calculamos la aparente del punto de plena turbina.", r`S = \frac{P}{\cos\varphi}`),
      paso("Elegimos esa corriente como nominal.", r`S_n = 25\ \text{MVA}`),
    ], "Es el punto con más corriente.")],
    [2, duda("ap-pd4-media", "¿Cabe la media carga en la corriente nominal?", [
      paso("Calculamos la aparente de la media carga.", r`\sqrt{0{,}4^2 + 0{,}8^2} \approx 0{,}894`),
      paso("Comparamos con 1.", r`0{,}894 < 1`),
    ], "Sí: el inducido no limita aquí.")],
    [3, duda("ap-pd4-e0", "¿Por qué este punto fija la excitación máxima?", [
      paso("Calculamos la excitación del punto de mucha reactiva.", KIRCHHOFF),
      paso("Vemos que sale alta, porque casi toda la corriente es reactiva.", r`E_0 \approx 2{,}28`),
    ], "El inductor tiene que poder darla.")],
    [4, duda("ap-pd4-cuadrado", "¿De dónde sale la ecuación del punto nominal?", [
      paso("Escribimos E0 con corriente 1 y ángulo nominal.", r`1 + j\,1{,}5\,(\cos\varphi_n - j\sin\varphi_n)`),
      paso("Separamos parte real e imaginaria y aplicamos Pitágoras.", CUADRADO),
    ], "Como seno más coseno al cuadrado es 1, queda una ecuación en el seno.")],
    [5, duda("ap-pd4-despeja", "¿Por qué sale 0,76?", [
      paso("Despejamos el seno.", r`\sin\varphi_n = \frac{2{,}28^2 - 3{,}25}{3} \approx 0{,}65`),
      paso("Pasamos al coseno.", r`\cos\varphi_n = \sqrt{1 - 0{,}65^2} \approx 0{,}76`),
    ], "Sale positivo: era inductivo, como supusimos.")],
    ["resultado", duda("ap-pd4-res", "¿Por qué el factor de potencia nominal es menor que 0,8?", [
      paso("Comparamos la excitación que pide cada punto.", r`2{,}25 < 2{,}28`),
      paso("Vemos que la media carga pide más excitación, y la placa tiene que cubrirla.", r`\cos\varphi_n = 0{,}76`),
    ], "Con 0,8 de placa no llegaría a los 20 Mvar.")],
  ]),

  // ── Propuesto D.5 ─────────────────────────────────────────────────────
  ejercicio(4, "ap-prop-d5", [
    ["enunciado", duda("ap-pd5-trafo", "¿Cómo se trata el transformador?", [
      paso("Lo sustituimos por su reactancia de cortocircuito en por unidad.", r`x_{cc} = 0{,}1`),
      paso("Sumamos las reactancias en serie entre E0 y la red.", r`X_T = 1{,}3 + 0{,}1`),
    ], "Con la misma potencia base, se suman tal cual.")],
    [1, duda("ap-pd5-xt", "¿Por qué usamos 1,4 y no 1,3?", [
      paso("Miramos qué hay entre E0 y la tensión fija de la red.", r`X_s + x_{cc}`),
      paso("Aplicamos la fórmula de potencia entre esos dos puntos.", PDELTA),
    ], "La fórmula vale entre dos tensiones con una reactancia en medio.")],
    [2, duda("ap-pd5-q", "¿Esta reactiva es la de la red o la de bornes?", [
      paso("Miramos entre qué puntos aplicamos la fórmula: de E0 a la red.", QDELTA),
      paso("Obtenemos la reactiva que llega a la red.", r`Q \approx 0{,}25`),
    ], "La de bornes se calcula después.")],
    [3, duda("ap-pd5-i", "¿Por qué la corriente es la aparente?", [
      paso("Calculamos la aparente en la red.", r`S = \sqrt{P^2 + Q^2}`),
      paso("Dividimos entre la tensión de la red, que vale 1.", r`I = S/U`),
    ], "Por eso coinciden.")],
    [4, duda("ap-pd5-qb", "¿Por qué sumamos xcc por I al cuadrado?", [
      paso("Recordamos que una reactancia consume reactiva.", r`Q_x = X\,I^2`),
      paso("Sumamos a lo que llega a la red lo que se queda en el transformador.", r`Q_b = Q + x_{cc}\,I^2`),
    ], "En bornes sale más reactiva que en la red.")],
    [5, duda("ap-pd5-emax", "¿Por qué la excitación máxima usa 1,3 y no 1,4?", [
      paso("Recordamos que el punto nominal es el del generador, en sus bornes.", EMAX),
      paso("Ponemos solo la síncrona entre E0 y bornes.", r`|1 + j\,1{,}3\angle{-36{,}9^\circ}|`),
    ], "El transformador no cuenta para la placa del generador.")],
    [6, duda("ap-pd5-novale", "¿Por qué no vale la corriente nominal?", [
      paso("Calculamos la excitación con corriente 1 y 0,7 de factor de potencia.", r`|1 + j\,1{,}4\angle{-45{,}6^\circ}| \approx 2{,}23`),
      paso("Comparamos con la máxima.", r`2{,}23 > 2{,}06`),
    ], "Pasaría del límite del inductor.")],
    [7, duda("ap-pd5-emaxq", "¿Por qué fijamos E0 en la máxima?", [
      paso("Sabemos que manda el inductor: lo apuramos.", r`E_0 = 2{,}06`),
      paso("Calculamos el ángulo con la potencia y luego la reactiva.", r`\sin\delta = \frac{0{,}7\cdot 1{,}4}{2{,}06}`),
    ], "Sale 0,58 por unidad.")],
    [8, duda("ap-pd5-check", "¿Qué comprobamos al final?", [
      paso("Calculamos la corriente del nuevo punto.", r`\sqrt{0{,}7^2 + 0{,}58^2} \approx 0{,}91`),
      paso("Comparamos con la nominal.", r`0{,}91 < 1`),
    ], "El inducido no se sobrecarga.")],
    ["resultado", duda("ap-pd5-res", "¿Cuántos Mvar son 0,58 por unidad?", [
      paso("Multiplicamos por la base de 20 MVA.", r`0{,}58\cdot 20`),
      paso("Obtenemos la reactiva en la red.", r`\approx 11{,}6\ \text{Mvar}`),
    ], "Con 0,77 de factor de potencia en la red.")],
  ]),

  // ── Propuesto D.6 ─────────────────────────────────────────────────────
  ejercicio(5, "ap-prop-d6", [
    ["enunciado", duda("ap-pd6-margen", "¿Qué significa funcionar entre 0,8 inductivo y 0,9 capacitivo?", [
      paso("Medimos el ángulo de la corriente respecto a la tensión de bornes.", r`\varphi_b`),
      paso("Buscamos qué extremo pide más excitación.", r`E_0\ \text{máxima}`),
    ], "La placa tiene que cubrir ese extremo.")],
    [1, duda("ap-pd6-ref", "¿Por qué tomamos la tensión de bornes como referencia?", [
      paso("Leemos que el factor de potencia es en bornes.", r`\underline{I} = 1\angle{-36{,}9^\circ}\ \text{respecto a}\ \underline{U}_b`),
      paso("Escribimos la red restando la caída del transformador.", r`\underline{U} = \underline{U}_b - jx_{cc}\,\underline{I}`),
    ], "Así el ángulo de la corriente es el que dice el enunciado.")],
    [2, duda("ap-pd6-ub", "¿Cómo se despeja la tensión de bornes?", [
      paso("Igualamos el módulo de la tensión de la red a 1.", r`(U_b - 0{,}078)^2 + 0{,}104^2 = 1`),
      paso("Tomamos la raíz positiva.", r`U_b = 0{,}078 + \sqrt{1 - 0{,}104^2}`),
    ], "Sale 1,073, algo por encima de la red.")],
    [3, duda("ap-pd6-e0", "¿Por qué ahora sumamos solo Xs?", [
      paso("Recorremos la malla desde E0 hasta los bornes.", r`\underline{E}_0 = \underline{U}_b + jX_s\,\underline{I}`),
      paso("Sustituimos la corriente en forma binómica.", r`1{,}5\,j\,(0{,}8 - j\,0{,}6) = 0{,}9 + j\,1{,}2`),
    ], "Sale 2,31 por unidad.")],
    [4, duda("ap-pd6-cap", "¿Por qué no manda el caso capacitivo?", [
      paso("Calculamos la excitación con 0,9 capacitivo.", r`E_0 \approx 1{,}38`),
      paso("Comparamos las dos.", r`1{,}38 < 2{,}31`),
    ], "Con corriente adelantada la excitación es menor.")],
    [5, duda("ap-pd6-fdp", "¿Cómo pasamos de E0 máxima al factor de potencia?", [
      paso("Escribimos el punto nominal con corriente 1 y ángulo nominal.", CUADRADO),
      paso("Despejamos el seno con E0 de 2,31.", r`\sin\varphi_n = \frac{2{,}31^2 - 3{,}25}{3}`),
    ], "Sale 0,72.")],
    ["resultado", duda("ap-pd6-res", "¿Qué cambia si medimos el ángulo respecto a la red?", [
      paso("Repetimos con la corriente a 36,9 grados de la red y no de bornes.", r`E_0 \approx 2{,}37`),
      paso("Obtenemos un factor de potencia algo menor.", r`\cos\varphi_n \approx 0{,}61`),
    ], "Por eso hay que fijarse en dónde se mide el factor de potencia.")],
  ]),

  // ── Clase D.2 ─────────────────────────────────────────────────────────
  ejercicio(6, "ap-clase-d2", [
    ["enunciado", duda("ap-d2-base", "¿Por qué todo va en la base del generador?", [
      paso("Leemos que las reactancias están en la base del generador.", r`X_s = 0{,}9,\ X_L = 0{,}6`),
      paso("Sumamos sin cambiar de base.", r`X_s + X_L/2`),
    ], "Así se pueden sumar directamente.")],
    [1, duda("ap-d2-paralelo", "¿Por qué las dos líneas dan 0,3?", [
      paso("Ponemos dos reactancias iguales en paralelo.", r`\frac{0{,}6\cdot 0{,}6}{0{,}6 + 0{,}6}`),
      paso("Obtenemos la mitad de una.", r`0{,}3`),
    ], "Dos caminos iguales reparten la corriente a medias.")],
    [2, duda("ap-d2-ub", "¿Por qué la tensión de bornes queda por debajo de 1?", [
      paso("Ponemos la corriente en fase con la tensión de bornes.", r`U^2 = U_b^2 + (0{,}3\,I)^2`),
      paso("Despejamos con la red a 1.", r`U_b = \sqrt{1 - 0{,}09}`),
    ], "La red es la hipotenusa: bornes queda más baja.")],
    [3, duda("ap-d2-q", "¿Por qué llega reactiva negativa a la red?", [
      paso("Vemos que en bornes no hay reactiva.", r`Q_b = 0`),
      paso("Restamos la que consumen las líneas.", r`Q = Q_b - \frac{X_L}{2}\,I^2`),
    ], "La red le da a la línea la reactiva que necesita.")],
    [4, duda("ap-d2-e0", "¿Por qué E0 sale con Pitágoras sobre bornes?", [
      paso("Recordamos que la corriente va en fase con la tensión de bornes.", r`jX_s\,I \perp U_b`),
      paso("Sumamos en cuadratura.", r`E_0 = \sqrt{U_b^2 + (X_s\,I)^2}`),
    ], "Sale 1,31 por unidad.")],
    [5, duda("ap-d2-p0", "¿Por qué sin potencia activa el ángulo es cero?", [
      paso("Escribimos la potencia entre E0 y la red.", PDELTA),
      paso("Igualamos a cero.", r`\sin\delta = 0`),
    ], "E0 y la red quedan en fase.")],
    [6, duda("ap-d2-recta", "¿Por qué se suman en línea recta?", [
      paso("Ponemos la corriente a noventa grados, solo reactiva.", r`\underline{I} = 0{,}5\angle{-90^\circ}`),
      paso("Vemos que todas las caídas quedan en fase con la tensión.", r`jX\,\underline{I} = X\,I`),
    ], "E0 vale 1,6 y bornes 1,15.")],
    [7, duda("ap-d2-pa", "¿Qué es la potencia máxima con dos líneas?", [
      paso("Ponemos el seno igual a 1.", r`P_{max} = \frac{E_0\,U}{X_s + X_L/2}`),
      paso("Sustituimos.", r`\frac{1{,}31}{1{,}2} \approx 1{,}09`),
    ], "Es el máximo que puede transmitir.")],
    [8, duda("ap-d2-pd", "¿Por qué baja la potencia máxima al quitar una línea?", [
      paso("Cambiamos 0,3 por 0,6 en la reactancia total.", r`X = 0{,}9 + 0{,}6 = 1{,}5`),
      paso("Calculamos el nuevo máximo con la misma excitación.", r`\frac{1{,}31}{1{,}5} \approx 0{,}87`),
    ], "Más reactancia, menos potencia transmisible.")],
    [9, duda("ap-d2-sincro", "¿Por qué se sale de sincronismo?", [
      paso("Comparamos la potencia de la turbina con la máxima de la nueva curva.", r`0{,}954 > 0{,}87`),
      paso("Vemos que ningún ángulo iguala las dos: el rotor sigue acelerando.", r`P_T > P_{d,\,max}`),
    ], "Habría que subir la excitación o bajar la turbina.")],
    ["resultado", duda("ap-d2-res", "¿Qué habría evitado la pérdida de sincronismo?", [
      paso("Subimos la excitación para que la nueva curva llegue a la turbina.", r`E_0 \ge 0{,}954\cdot 1{,}5 \approx 1{,}43`),
      paso("O bajamos la potencia de la turbina por debajo de 0,87.", r`P_T < 0{,}87`),
    ], "Con la excitación de a), no hay equilibrio.")],
  ]),

  // ── Clase D.3 ─────────────────────────────────────────────────────────
  ejercicio(7, "ap-clase-d3", [
    ["enunciado", duda("ap-d3-b2", "¿Qué se toma del problema B.2?", [
      paso("Tomamos la cadena: generador, transformador y red equivalente.", r`X_s,\ x_{cc},\ X_{eq}`),
      paso("Mantenemos también la corriente de aquel punto.", r`I = 0{,}8`),
    ], "Se cambia el reparto entre activa y reactiva.")],
    [1, duda("ap-d3-fase", "¿Qué significa factor de potencia 1 en bornes?", [
      paso("Ponemos la corriente en fase con la tensión de bornes.", r`\underline{I} = 0{,}8\angle\theta_b`),
      paso("Vemos que en bornes no hay reactiva.", r`Q_b = 0`),
    ], "Todo lo que sale de bornes es activa.")],
    [2, duda("ap-d3-ub", "¿Por qué sumamos xcc y Xeq?", [
      paso("Miramos qué hay entre los bornes y el nudo de tensión fija.", r`x_{cc} + X_{eq} = 0{,}14`),
      paso("Aplicamos Pitágoras con la caída a noventa grados.", r`U_b^2 + (0{,}14\cdot 0{,}8)^2 = 1`),
    ], "Sale casi 1.")],
    [3, duda("ap-d3-p", "¿Por qué la activa es la misma en bornes y en la red?", [
      paso("Recordamos que las reactancias no consumen activa.", r`P_X = 0`),
      paso("Calculamos la activa en bornes.", r`P = U_b\,I`),
    ], "Sin resistencias, toda llega.")],
    [4, duda("ap-d3-q", "¿Por qué el apunte usa solo xcc en la reactiva?", [
      paso("Calculamos la reactiva consumida en el transformador.", r`x_{cc}\,I^2 = 0{,}13\cdot 0{,}64`),
      paso("Restamos de cero, la reactiva en bornes.", r`Q = -0{,}083`),
    ], "Es la que llega al nudo de 400 kV, antes de la red equivalente.")],
    ["resultado", duda("ap-d3-res", "¿Cómo se pasa a MW y Mvar?", [
      paso("Multiplicamos por la base de 300 MVA.", r`0{,}795\cdot 300,\ 0{,}083\cdot 300`),
      paso("Obtenemos las potencias reales.", r`238{,}5\ \text{MW},\ -25\ \text{Mvar}`),
    ], "La reactiva va de la red al generador.")],
  ]),

  // ── Propuesto D.2 ─────────────────────────────────────────────────────
  ejercicio(8, "ap-prop-d2", [
    ["enunciado", duda("ap-pd2-dato", "¿Qué fija el punto de funcionamiento?", [
      paso("Leemos que la tensión de bornes y la corriente son nominales.", r`U_b = 1,\ I = 1`),
      paso("Vemos que falta el ángulo de la corriente: lo sacamos de la línea.", r`\varphi = ?`),
    ], "Es una ecuación con el ángulo como incógnita.")],
    [1, duda("ap-pd2-pu", "¿Cómo pasamos 3,75 ohmios a por unidad?", [
      paso("Calculamos la impedancia base con la tensión de fase y la corriente nominal.", r`Z_b = \frac{U_n/\sqrt3}{I_n}`),
      paso("Dividimos.", PUNIDAD),
    ], "Sale 0,4 por unidad.")],
    [2, duda("ap-pd2-ec", "¿De dónde sale la ecuación del seno?", [
      paso("Escribimos la tensión de bornes como la red más la caída de la línea.", r`\underline{U}_b = 1 + j\,0{,}4\,(\cos\varphi - j\sin\varphi)`),
      paso("Igualamos su módulo al cuadrado a 1 y simplificamos.", r`1 = 1 + 0{,}8\sin\varphi + 0{,}16`),
    ], "Queda el seno solo.")],
    [3, duda("ap-pd2-signo", "¿Qué significa que el seno salga negativo?", [
      paso("Recordamos que supusimos la corriente retrasada.", r`\sin\varphi > 0\ \text{inductivo}`),
      paso("Vemos que sale menos 0,2: la corriente va adelantada.", r`\varphi \approx -11{,}5^\circ`),
    ], "Respecto a la red es capacitiva.")],
    [4, duda("ap-pd2-e0", "¿Por qué partimos de la tensión de bornes?", [
      paso("Recorremos la malla desde E0 hasta los bornes.", r`\underline{E}_0 = \underline{U}_b + jX_s\,\underline{I}`),
      paso("Sustituimos los dos fasores ya calculados.", r`1\angle 23{,}1^\circ + j\,1{,}4\angle 11{,}5^\circ`),
    ], "Sale 1,87 por unidad.")],
    [5, duda("ap-pd2-xt", "¿Por qué usamos 1,8?", [
      paso("Sumamos la síncrona y la línea entre E0 y la red.", r`X_T = 1{,}4 + 0{,}4`),
      paso("Aplicamos las fórmulas de potencia con el ángulo de E0.", QDELTA),
    ], "Así obtenemos lo que llega a la red.")],
    [6, duda("ap-pd2-qb", "¿Por qué en bornes la reactiva es positiva?", [
      paso("Sumamos a la de la red la que consume la línea.", r`Q_b = -0{,}2 + 0{,}4\cdot 1^2`),
      paso("Obtenemos el valor en bornes.", r`Q_b = 0{,}2`),
    ], "El generador da reactiva, pero la línea gasta más de la que da.")],
    ["resultado", duda("ap-pd2-res", "¿Por qué la red recibe reactiva negativa?", [
      paso("Comparamos lo que da el generador con lo que consume la línea.", r`0{,}2 < 0{,}4`),
      paso("Vemos que la diferencia la pone la red.", r`Q = -0{,}2`),
    ], "Para mantener la tensión de bornes en 1, la red aporta reactiva.")],
  ]),

  // ── Propuesto D.3 ─────────────────────────────────────────────────────
  ejercicio(9, "ap-prop-d3", [
    ["enunciado", duda("ap-pd3-dos", "¿Dónde se mide cada factor de potencia?", [
      paso("Distinguimos la red, al otro lado del transformador, y los bornes del alternador.", r`\cos\varphi,\ \cos\varphi_b`),
      paso("Vemos que el transformador cambia el ángulo entre los dos.", r`x_{cc} = 0{,}14`),
    ], "Por eso piden los dos.")],
    [1, duda("ap-pd3-p", "¿Cómo sale la activa?", [
      paso("Ponemos la aparente a 1 por ser corriente nominal con la red a 1.", r`S = 1`),
      paso("Restamos la reactiva al cuadrado.", r`P = \sqrt{1 - 0{,}6^2} = 0{,}8`),
    ], "En la red el factor de potencia es 0,8.")],
    [2, duda("ap-pd3-ub", "¿Por qué la tensión de bornes sube por encima de 1?", [
      paso("Sumamos a la red la caída en el transformador.", r`1 + j\,0{,}14\angle{-36{,}9^\circ} = 1{,}084 + j\,0{,}112`),
      paso("Vemos que con corriente retrasada la caída suma en la dirección de la tensión.", r`|\underline{U}_b| \approx 1{,}09`),
    ], "Al ceder reactiva, el generador sube la tensión.")],
    [3, duda("ap-pd3-ang", "¿Por qué se suman los ángulos?", [
      paso("Medimos el ángulo de la corriente desde la tensión de bornes.", r`\varphi_b = \theta_{U_b} - \theta_I`),
      paso("Sustituimos 5,9 y menos 36,9.", r`5{,}9 + 36{,}9`),
    ], "En bornes el factor de potencia es peor.")],
    [4, duda("ap-pd3-b", "¿Por qué la activa no cambia?", [
      paso("Recordamos que sin pérdidas la activa es la de la turbina.", r`P = P_T`),
      paso("Vemos que la excitación solo cambia la reactiva.", r`P = 0{,}8`),
    ], "Con factor de potencia 1, toda la corriente es activa.")],
    [5, duda("ap-pd3-i", "¿Por qué los apuntes dan 0,8 directamente?", [
      paso("Tomamos la tensión de bornes igual a 1.", r`I = \frac{P}{U_b} \approx \frac{0{,}8}{1}`),
      paso("Comparamos con la cuenta exacta.", r`U_b \approx 0{,}994 \Rightarrow I \approx 0{,}805`),
    ], "La diferencia es menor del uno por ciento.")],
    ["resultado", duda("ap-pd3-res", "¿Por qué baja la corriente?", [
      paso("Quitamos la parte reactiva de la corriente en bornes.", r`I = \sqrt{I_p^2 + I_q^2}`),
      paso("Dejamos solo la activa.", r`1 \to 0{,}8`),
    ], "Con factor de potencia 1 la corriente es la mínima.")],
  ]),

  // ── Clase D.6 ─────────────────────────────────────────────────────────
  ejercicio(11, "ap-clase-d6", [
    ["enunciado", duda("ap-d6-scig", "¿Qué es un SCIG?", [
      paso("Reconocemos un motor de inducción de jaula girando por encima del sincronismo.", r`n > n_1,\ s < 0`),
      paso("Vemos que necesita reactiva de la red para magnetizarse.", r`Q > 0\ \text{absorbida}`),
    ], "Por eso hacen falta condensadores para el factor de potencia 1.")],
    [1, duda("ap-d6-p1", "¿Por qué la reactiva es la de los condensadores?", [
      paso("Leemos que se necesitan 532,5 kvar para factor de potencia 1.", r`Q_{cond} = Q_{maq}`),
      paso("Usamos esa reactiva en el triángulo de potencias.", r`P_1 = \sqrt{S^2 - Q^2}`),
    ], "Los condensadores dan justo la que absorbe la máquina.")],
    [2, duda("ap-d6-criterio", "¿Por qué ponemos signos negativos?", [
      paso("Usamos el criterio de motor: lo que entra es positivo.", r`P > 0\ \text{entra}`),
      paso("Ponemos negativas la potencia eléctrica y la del eje del generador.", r`P_1 < 0,\ P_{eje} < 0`),
    ], "Así valen las mismas fórmulas que en el motor.")],
    [3, duda("ap-d6-pmi", "¿Por qué sumamos las pérdidas rotacionales?", [
      paso("Escribimos el balance del eje con el criterio de motor.", r`P_{eje} = P_{mi} - P_{rot}`),
      paso("Despejamos la mecánica interna.", r`P_{mi} = -1\,358{,}7 + 70{,}6`),
    ], "En valor absoluto, al rotor llega menos que lo que da la turbina.")],
    [4, duda("ap-d6-pcu", "¿Por qué se reparten a medias las pérdidas?", [
      paso("Leemos que las del estátor y las del rotor son iguales.", r`P_{cu1} = P_{cu2}`),
      paso("Dividimos la diferencia entre dos.", r`\frac{-1\,250 + 1\,288{,}1}{2}`),
    ], "Salen 19 kW cada una.")],
    [5, duda("ap-d6-n", "¿De dónde sale la relación con n2?", [
      paso("Recordamos que las pérdidas del rotor son la potencia de entrehierro por s.", PCU2),
      paso("Despejamos la velocidad con seis polos.", N1),
    ], "Sale 1 015 rpm, por encima de 1 000.")],
    ["resultado", duda("ap-d6-res", "¿Por qué tan poco por encima del sincronismo?", [
      paso("Calculamos el deslizamiento.", r`s = \frac{1\,000 - 1\,015}{1\,000} = -0{,}015`),
      paso("Recordamos que en máquinas grandes el deslizamiento nominal es pequeño.", r`|s| \approx 1{,}5\,\%`),
    ], "Un SCIG gira casi a velocidad fija.")],
  ]),

  // ── Clase D.7 ─────────────────────────────────────────────────────────
  ejercicio(12, "ap-clase-d7", [
    ["enunciado", duda("ap-d7-placa", "¿Qué significa la potencia de placa en un generador?", [
      paso("Recordamos que en un motor la placa da la potencia del eje.", r`P_n = P_{eje}`),
      paso("Vemos que en un generador da la eléctrica que entrega.", r`P_n = P_1`),
    ], "Por eso la turbina tiene que dar más.")],
    [1, duda("ap-d7-in", "¿Por qué la corriente nominal no lleva el rendimiento?", [
      paso("Calculamos con la potencia eléctrica, que es la de placa.", r`I_{1n} = \frac{P_n}{\sqrt3\,U\cos\varphi}`),
      paso("Sustituimos.", r`\frac{750\,000}{\sqrt3\cdot 690\cdot 0{,}89}`),
    ], "Sale 705 A.")],
    [2, duda("ap-d7-pmi", "¿Por qué dividimos entre el rendimiento?", [
      paso("Escribimos el rendimiento de un generador.", r`\eta = \frac{P_{sale}}{P_{entra}} = \frac{750}{P_{eje}}`),
      paso("Despejamos la del eje y sumamos las rotacionales.", r`P_{mi} = -\frac{750}{0{,}87} + 89{,}7`),
    ], "Sale menos 772,4 kW.")],
    [3, duda("ap-d7-m", "¿Para qué calculamos el par?", [
      paso("Recordamos que la característica recta relaciona par y n2.", r`M = k\,n_2`),
      paso("Dividimos la potencia entre la velocidad angular.", r`M = \frac{P_{mi}}{\Omega}`),
    ], "Así podemos pasar a otra velocidad.")],
    [4, duda("ap-d7-recta", "¿Por qué el par es proporcional a n2?", [
      paso("Recordamos la característica mecánica recta, válida cerca del sincronismo.", r`M = k\,U^2\,n_2`),
      paso("Hacemos la proporción con la tensión fija.", r`\frac{M}{M_n} = \frac{n_2}{n_{2n}}`),
    ], "Con 13 rpm de deslizamiento frente a 22.")],
    [5, duda("ap-d7-pmi2", "¿Por qué multiplicamos por 1 513 y no por 1 522?", [
      paso("Usamos la velocidad del nuevo punto.", r`\Omega = \frac{2\pi\cdot 1\,513}{60}`),
      paso("Multiplicamos por el nuevo par.", r`P_{mi} = M_i\,\Omega`),
    ], "Sale menos 453,7 kW.")],
    [6, duda("ap-d7-pcu", "¿Por qué las pérdidas salen positivas?", [
      paso("Multiplicamos dos negativos: la potencia y el cociente de velocidades.", PCU2),
      paso("Sustituimos.", r`\frac{-13}{1\,513}\cdot(-453{,}7)`),
    ], "Las pérdidas siempre son positivas.")],
    [7, duda("ap-d7-p1", "¿Por qué sumamos las pérdidas a un número negativo?", [
      paso("Escribimos el balance con el criterio de motor.", r`P_1 = P_{mi} + P_{cu1} + P_{cu2}`),
      paso("Vemos que en valor absoluto a la red llega menos.", r`|P_1| < |P_{mi}|`),
    ], "Llegan 445,9 kW a la red.")],
    [8, duda("ap-d7-i", "¿Por qué la corriente también va con n2?", [
      paso("Recordamos la característica recta para la corriente.", r`I = k'\,U\,n_2`),
      paso("Hacemos la proporción y calculamos el factor de potencia.", r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I_1}`),
    ], "Sale 0,895.")],
    ["resultado", duda("ap-d7-res", "¿Por qué el factor de potencia casi no cambia?", [
      paso("Comparamos con el nominal.", r`0{,}895\ \text{frente a}\ 0{,}89`),
      paso("Vemos que con la aproximación recta la corriente y la potencia bajan casi en la misma proporción.", r`\frac{P}{S}\ \text{casi constante}`),
    ], "Es una consecuencia de la aproximación.")],
  ]),

  // ── Clase D.8 ─────────────────────────────────────────────────────────
  ejercicio(13, "ap-clase-d8", [
    ["enunciado", duda("ap-d8-dfig", "¿Qué es un DFIG?", [
      paso("Reconocemos una máquina de rotor bobinado con un convertidor en el rotor.", r`\text{RSC} + \text{GSC}`),
      paso("Vemos que el convertidor fija la corriente del rotor y su frecuencia.", r`f_2 = |s|\,f_1`),
    ], "Así puede generar a velocidad variable.")],
    [1, duda("ap-d8-s", "¿Por qué el deslizamiento es negativo?", [
      paso("Leemos que gira por encima del sincronismo.", r`n > n_1`),
      paso("Aplicamos la definición de deslizamiento.", r`s = \frac{n_1 - n}{n_1} < 0`),
    ], "La frecuencia da el tamaño; el sentido da el signo.")],
    [2, duda("ap-d8-e0", "¿Por qué E0 es Xm por I2'?", [
      paso("Vemos que la corriente del rotor entra en el nudo de la magnetizante.", r`\underline{I}_2'\ \text{por}\ jX_m`),
      paso("Sustituimos la rama del rotor por una fuente equivalente detrás de Xm.", r`E_0 = X_m\,I_2'`),
    ], "Funciona como la excitación de un síncrono.")],
    [3, duda("ap-d8-i1", "¿Por qué se suman Xm y X1?", [
      paso("Vemos que la corriente del estátor recorre las dos reactancias en serie.", r`X_m + X_1 = 3{,}36`),
      paso("Aplicamos Pitágoras con factor de potencia 1.", r`E_0^2 = U_1^2 + (3{,}36\,I_1)^2`),
    ], "Sale 257,3 A.")],
    [4, duda("ap-d8-p1", "¿Por qué el factor de potencia vale 1?", [
      paso("Leemos que funciona con factor de potencia 1.", r`\cos\varphi = 1`),
      paso("Calculamos la potencia del estátor.", r`P_1 = \sqrt3\,U\,I_1`),
    ], "Sale 307,5 kW.")],
    [5, duda("ap-d8-pred", "¿Por qué la red recibe más que el estátor?", [
      paso("Recordamos que la potencia del rotor es la de entrehierro por s.", r`P_{RSC} = s\,P_1`),
      paso("Restamos un número negativo.", DFIG),
    ], "Por encima del sincronismo, el rotor también entrega.")],
    ["resultado", duda("ap-d8-res", "¿Qué parte da el rotor?", [
      paso("Restamos la del estátor a la total.", r`362{,}8 - 307{,}5`),
      paso("Obtenemos la del convertidor.", r`\approx 55{,}3\ \text{kW}`),
    ], "Es el 18 % de la del estátor, igual que el deslizamiento.")],
  ]),

  // ── Clase D.9 ─────────────────────────────────────────────────────────
  ejercicio(14, "ap-clase-d9", [
    ["enunciado", duda("ap-d9-tsr", "¿Qué es la velocidad específica?", [
      paso("Comparamos la velocidad de la punta de la pala con la del viento.", LAMBDA),
      paso("Vemos que con ella fija, la turbina gira proporcional al viento.", r`\omega_T = \frac{\lambda\,v}{R}`),
    ], "Se mantiene en su valor óptimo para sacar más potencia.")],
    [1, duda("ap-d9-r", "¿Por qué usamos 15 m?", [
      paso("Leemos el diámetro de 30 m.", r`D = 30\ \text{m}`),
      paso("Tomamos el radio, que es lo que va en la fórmula.", r`R = 15\ \text{m}`),
    ], "La velocidad de la punta es omega por el radio.")],
    [2, duda("ap-d9-mult", "¿Por qué multiplicamos por 33,5?", [
      paso("Leemos la relación 1:33,5 de la multiplicadora.", r`n = i\,n_T`),
      paso("Multiplicamos la velocidad de la turbina.", r`51{,}6\cdot 33{,}5`),
    ], "El generador gira mucho más rápido.")],
    [3, duda("ap-d9-n1", "¿Por qué el sincronismo es 1 500?", [
      paso("Contamos los pares de polos de un tetrapolar.", r`p = 2`),
      paso("Calculamos.", N1),
    ], "Gira por encima: el deslizamiento es negativo.")],
    [4, duda("ap-d9-prsc", "¿Por qué dividimos entre 1 − s?", [
      paso("Escribimos la potencia a la red del DFIG.", DFIG),
      paso("Despejamos la del estátor y multiplicamos por s.", r`P_{RSC} = s\,P_1`),
    ], "Sale negativa: el rotor entrega.")],
    [5, duda("ap-d9-f2", "¿Por qué usamos el valor absoluto?", [
      paso("Calculamos la frecuencia como deslizamiento por la de la red.", r`f_2 = s\,f_1`),
      paso("Tomamos el módulo: el signo solo indica el sentido de la secuencia.", r`|f_2| \approx 7{,}6`),
    ], "El convertidor trabaja a 7,6 Hz.")],
    ["resultado", duda("ap-d9-res", "¿Qué parte de la potencia pasa por el convertidor?", [
      paso("Comparamos la del rotor con la total.", r`\frac{123{,}1}{935{,}2}`),
      paso("Obtenemos el porcentaje.", r`\approx 13\,\%`),
    ], "Por eso el convertidor de un DFIG es pequeño.")],
  ]),

  // ── Clase D.10 ────────────────────────────────────────────────────────
  ejercicio(15, "ap-clase-d10", [
    ["enunciado", duda("ap-d10-plan", "¿Por dónde empezamos?", [
      paso("Sacamos la velocidad del viento de la potencia.", r`P \sim v^3`),
      paso("Seguimos con la velocidad de giro, el deslizamiento y el circuito.", r`n,\ s,\ I_1,\ U_2'`),
    ], "Cada dato lleva al siguiente.")],
    [1, duda("ap-d10-peje", "¿Por qué sumamos las rotacionales?", [
      paso("Vemos que sin pérdidas eléctricas la turbina da lo de la red más las rotacionales.", r`P_{eje} = P_{red} + P_{rot}`),
      paso("Sumamos en los dos puntos.", r`935{,}2 + 54{,}7,\ 394{,}5 + 54{,}7`),
    ], "Es la potencia de la turbina.")],
    [2, duda("ap-d10-cubo", "¿Por qué la potencia va con el cubo del viento?", [
      paso("Recordamos la potencia de la turbina con el coeficiente de potencia fijo.", r`P = k\,A\,C_p\,v^3`),
      paso("Hacemos la proporción entre los dos puntos.", r`\frac{v_2}{v_1} = \left(\frac{P_2}{P_1}\right)^{1/3}`),
    ], "Sale 7,68 m/s.")],
    [3, duda("ap-d10-omega", "¿Por qué el radio es 17,5?", [
      paso("Tomamos la mitad del diámetro de 35 m.", r`R = 17{,}5\ \text{m}`),
      paso("Aplicamos la velocidad específica.", LAMBDA),
    ], "Luego multiplicamos por la relación 47,6.")],
    [4, duda("ap-d10-polos", "¿Por qué el sincronismo es 1 500 si dice hexapolar?", [
      paso("Probamos con seis polos.", r`n_1 = 1\,000\ \text{rpm} \Rightarrow s = -0{,}68`),
      paso("Vemos que ese deslizamiento es absurdo y probamos con dos pares de polos.", r`n_1 = 1\,500 \Rightarrow s \approx -0{,}118`),
    ], "Es una errata del enunciado.")],
    [5, duda("ap-d10-i1", "¿Por qué dividimos entre 1 − s?", [
      paso("Separamos la potencia del estátor de la del rotor.", DFIG),
      paso("Calculamos la corriente con factor de potencia 1.", r`I_1 = \frac{P_1}{\sqrt3\,U}`),
    ], "Sale 295,3 A.")],
    [6, duda("ap-d10-e1", "¿Por qué sumamos la caída en X1?", [
      paso("Recorremos el estátor desde la red hacia dentro.", r`\underline{E}_1 = \underline{U}_1 + jX_1\,\underline{I}_1`),
      paso("Dividimos por jXm para la magnetizante.", r`\underline{I}_m = \frac{\underline{E}_1}{jX_m}`),
    ], "La magnetizante va casi a noventa grados.")],
    [7, duda("ap-d10-i2", "¿Por qué sumamos I1 e Im?", [
      paso("Aplicamos la ley de nudos en la rama magnetizante, con el generador cediendo.", r`\underline{I}_2' = \underline{I}_1 + \underline{I}_m`),
      paso("Sumamos la caída en X2' para llegar a la tensión del rotor.", r`\underline{U}_2' = \underline{E}_1 + jX_2'\,\underline{I}_2'`),
    ], "Es la tensión del rotor referida al estátor, a 50 Hz.")],
    [8, duda("ap-d10-u", "¿Por qué multiplicamos por s?", [
      paso("Recordamos que la tensión real del rotor es la de 50 Hz por el deslizamiento.", r`U_{2s} = |s|\,U_2'`),
      paso("Pasamos al lado del rotor con la relación de tensiones.", r`\frac{1\,860}{690}`),
    ], "Salen unos 226 V.")],
    ["resultado", duda("ap-d10-res", "¿Por qué la tensión del convertidor es tan baja?", [
      paso("Comparamos con la nominal del rotor.", r`226\ \text{frente a}\ 1\,860\ \text{V}`),
      paso("Vemos que la tensión del rotor es proporcional al deslizamiento, pequeño.", r`|s| \approx 0{,}118`),
    ], "Por eso el convertidor se dimensiona para una fracción de la tensión.")],
  ]),

  // ── Problemas de repaso; 1 ────────────────────────────────────────────
  ejercicio(10, "rep-1", [
    ["enunciado", duda("rep1-dos", "¿Por qué hay dos soluciones en el apartado a?", [
      paso("Conocemos la activa y el módulo de la corriente, pero no el signo de la reactiva.", r`Q^2 = S^2 - P^2`),
      paso("Asociamos cada signo a una excitación.", r`Q > 0:\ \text{sobreexcitado}`),
    ], "Una cede reactiva y la otra la absorbe.")],
    [1, duda("rep1-i", "¿Por qué la corriente nominal es la de 220 kV?", [
      paso("Medimos la corriente en la red, en el lado de alta.", r`I_{2n} = \frac{S_n}{\sqrt3\,U_{2n}}`),
      paso("Dividimos la corriente medida.", r`\frac{735}{918{,}5}`),
    ], "Sale 0,8 por unidad.")],
    [2, duda("rep1-sobre", "¿Por qué la corriente va retrasada?", [
      paso("Vemos que sobreexcitado el generador cede reactiva.", r`Q > 0`),
      paso("Sumamos la caída en el transformador.", KIRCHHOFF),
    ], "La tensión de bornes sube a 1,076.")],
    [3, duda("rep1-sub", "¿Por qué ahora baja la tensión?", [
      paso("Adelantamos la corriente: el generador absorbe reactiva.", r`\underline{I} = 0{,}8\angle 36{,}9^\circ`),
      paso("Vemos que la caída tiene parte real negativa.", r`j\,0{,}12\angle 36{,}9^\circ`),
    ], "Queda en 0,933 por unidad.")],
    [4, duda("rep1-q", "¿Por qué restamos la reactiva del transformador?", [
      paso("Recordamos que el transformador consume reactiva.", r`Q_{cc} = x_{cc}\,I^2`),
      paso("Restamos de la reactiva en bornes.", r`Q = 0{,}621 - 0{,}1215`),
    ], "A la red llegan 0,5 por unidad.")],
    [5, duda("rep1-p", "¿Por qué la aparente es 0,9?", [
      paso("Tomamos la tensión de la red igual a 1.", r`S = U\,I = 0{,}9`),
      paso("Restamos la reactiva.", r`P = \sqrt{0{,}81 - 0{,}25}`),
    ], "Sale 0,748, unos 262 MW.")],
    ["resultado", duda("rep1-res", "¿Por qué el factor de potencia en la red es mejor que en bornes?", [
      paso("Comparamos las reactivas.", r`Q = 0{,}5 < Q_b = 0{,}621`),
      paso("Recordamos que la activa es la misma en los dos lados.", r`P_b = P`),
    ], "El transformador se queda parte de la reactiva.")],
  ]),
];

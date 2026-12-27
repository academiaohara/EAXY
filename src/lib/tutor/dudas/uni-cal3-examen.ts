import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de los problemas de la hoja del cuaderno `cal3-ejercicios` (Tema 3;
 * `ejercicios/uni-calc/SeriesExamen.tsx`). Van detrás de los 20 ejercicios propios, así que el `index` empieza en 20.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";
/** Los ejercicios propios del cuaderno van delante. */
const BASE = 20;

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `cal3x-${id}`,
  question,
  steps,
  result: { say: result },
});

/** Un ejercicio con una duda en cada paso, en orden (la primera va al paso 1). */
const ejercicio = (local: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `cal3x-${slug}`,
  setId: "cal3-ejercicios",
  index: BASE + local,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_CAL3_EXAMEN: ExerciseDoubts[] = [
  // ── Límites de sucesiones ──────────────────────────────────────────────
  ejercicio(0, "restas-raices", [
    duda("rr-conjugado", "¿Por qué multiplicamos por el conjugado?", [
      paso("Usamos suma por diferencia: quita la raíz.", r`(A - B)(A + B) = A^2 - B^2`),
      paso("Restamos: arriba se van los n².", r`(n^2 + 2n + 3) - n^2 = 2n + 3`),
    ], "Abajo queda una suma, que ya no es indeterminada."),
    duda("rr-cubos", "¿De dónde sale la diferencia de cubos?", [
      paso("Multiplicamos para comprobarla.", r`(A - B)(A^2 + AB + B^2) = A^3 - B^3`),
      paso("Ponemos A la raíz cúbica y B = n.", r`A^3 - B^3 = (n^3 + 2n^2) - n^3 = 2n^2`),
    ], "Es la versión cúbica del conjugado."),
    duda("rr-tres", "¿Por qué abajo queda 3n²?", [
      paso("Vemos que A se comporta como n.", r`\sqrt[3]{n^3 + 2n^2} \sim n`),
      paso("Sumamos los tres términos.", r`A^2 + AB + B^2 \sim n^2 + n^2 + n^2 = 3n^2`),
    ], "Por eso el límite es 2/3."),
  ]),
  ejercicio(1, "raices-cociente", [
    duda("rc-criterio", "¿Por qué la raíz n-ésima tiene el mismo límite que el cociente?", [
      paso("Escribimos a con n como producto de cocientes.", r`a_n = a_1\cdot\frac{a_2}{a_1}\cdots\frac{a_n}{a_{n - 1}}`),
      paso("Tomamos la raíz: es una media geométrica de los cocientes.", r`\text{media de valores que tienden a}\ L \to L`),
    ], "Solo vale si el límite del cociente existe."),
    duda("rc-n", "¿Por qué (n + 1)/n tiende a 1?", [
      paso("Dividimos arriba y abajo entre n.", r`\frac{n + 1}{n} = 1 + \frac{1}{n}`),
      paso("Hacemos el límite.", r`1 + \frac{1}{n} \to 1`),
    ], "Así que la raíz n-ésima de n tiende a 1."),
    duda("rc-e", "¿Por qué (n/(n + 1))ⁿ tiende a 1/e?", [
      paso("Lo escribimos como el inverso del número e.", r`\left(\frac{n}{n + 1}\right)^n = \frac{1}{\left(1 + \frac{1}{n}\right)^n}`),
      paso("Usamos el límite que define e.", r`\left(1 + \frac{1}{n}\right)^n \to e`),
    ], "La raíz n-ésima de n! crece como n/e."),
  ]),
  ejercicio(2, "numero-e", [
    duda("ne-regla", "¿De dónde sale la regla del número e?", [
      paso("Escribimos la potencia con logaritmos.", r`(1 + a_n)^{b_n} = e^{b_n\ln(1 + a_n)}`),
      paso("Usamos que el logaritmo se comporta como a con n.", r`\ln(1 + a_n) \sim a_n`),
    ], "Solo vale cuando a con n tiende a 0."),
    duda("ne-factorial", "¿Por qué (n! − 1)/n! tiende a 1?", [
      paso("Separamos la fracción.", r`\frac{n! - 1}{n!} = 1 - \frac{1}{n!}`),
      paso("Vemos que 1/n! tiende a 0.", r`\frac{1}{n!} \to 0`),
    ], "Es el número e con n! en lugar de n."),
    duda("ne-seno", "¿Por qué el seno de 1/n es 1/n?", [
      paso("Recordamos el infinitésimo del seno.", r`\operatorname{sen}u \sim u\ \text{si}\ u \to 0`),
      paso("Ponemos u = 1/n.", r`\operatorname{sen}\frac{1}{n} \sim \frac{1}{n}`),
    ], "Al multiplicar por n queda 1."),
  ]),
  ejercicio(3, "exponente-log", [
    duda("el-cero", "¿Por qué es 0 elevado a 0?", [
      paso("Miramos la base: arriba n, abajo n³.", r`\frac{n + 1}{3n^3 - 1} \to 0`),
      paso("Miramos el exponente.", r`\frac{1}{\ln(n^4 - 3)} \to 0`),
    ], "Con logaritmos se vuelve infinito entre infinito."),
    duda("el-logs", "¿Por qué ln(3n³ − 1) se comporta como 3 ln n?", [
      paso("Sacamos factor común n³.", r`\ln(3n^3 - 1) = \ln n^3 + \ln\left(3 - \tfrac{1}{n^3}\right)`),
      paso("Comparamos: el segundo tiende a ln 3, que es constante.", r`3\ln n + \ln 3 \sim 3\ln n`),
    ], "Igual, ln(n + 1) es ln n y ln(n⁴ − 3) es 4 ln n."),
    duda("el-coseno", "¿Por qué no es 1 elevado a infinito indeterminado?", [
      paso("Calculamos el coseno con n entero.", r`\cos 2\pi n = \cos 0 = 1`),
      paso("Elevamos 1 exacto a cualquier potencia.", r`1^{2n + 3} = 1`),
    ], "La indeterminación aparece solo si la base tiende a 1 sin ser 1."),
  ]),
  ejercicio(4, "infinitesimos", [
    duda("in-cadena", "¿Cómo encadenamos los dos infinitésimos?", [
      paso("Usamos ln(1 + u) como u, porque u tiende a 0.", r`u = \frac{1}{2n}\operatorname{sen}^3\frac{1}{n} \to 0`),
      paso("Dentro, cambiamos el seno por su ángulo.", r`\operatorname{sen}^3\frac{1}{n} \sim \frac{1}{n^3}`),
    ], "Arriba queda 8n por 1/(2n⁴)."),
    duda("in-angulo", "¿Por qué el ángulo tiende a π/3?", [
      paso("Dividimos entre n arriba y abajo.", r`\frac{2\pi - 2/n}{6 - 3/n}`),
      paso("Hacemos el límite.", r`\frac{2\pi}{6} = \frac{\pi}{3}`),
    ], "Y el coseno de π/3 es 1/2."),
    duda("in-resultado", "¿Por qué sale 4/n⁵?", [
      paso("Simplificamos arriba.", r`8n\cdot\frac{1}{2n^4} = \frac{4}{n^3}`),
      paso("Dividimos entre lo de abajo, que se comporta como n².", r`\frac{4/n^3}{n^2} = \frac{4}{n^5}`),
    ], "Tiende a 0."),
  ]),
  ejercicio(5, "stolz-log", [
    duda("sl-stolz", "¿Cuándo podemos usar Stolz?", [
      paso("Comprobamos que el denominador crece hacia infinito.", r`b_n = n\ln n \to +\infty`),
      paso("Calculamos el cociente de diferencias.", r`\frac{a_{n + 1} - a_n}{b_{n + 1} - b_n}`),
    ], "Si ese cociente tiene límite, el original tiene el mismo."),
    duda("sl-separar", "¿Cómo separamos (n + 1) ln(n + 1) − n ln n?", [
      paso("Repartimos el primer producto.", r`(n + 1)\ln(n + 1) = n\ln(n + 1) + \ln(n + 1)`),
      paso("Juntamos los logaritmos con n delante.", r`n\ln(n + 1) - n\ln n = n\ln\frac{n + 1}{n}`),
    ], "Así se ve qué término manda."),
    duda("sl-limite", "¿Por qué n ln(1 + 1/n) tiende a 1?", [
      paso("Usamos ln(1 + u) como u.", r`\ln\left(1 + \frac{1}{n}\right) \sim \frac{1}{n}`),
      paso("Multiplicamos por n.", r`n\cdot\frac{1}{n} = 1`),
    ], "Frente a ln(n + 1), que va a infinito, ese 1 no cuenta."),
  ]),
  ejercicio(6, "stirling", [
    duda("st-formula", "¿Qué dice la fórmula de Stirling?", [
      paso("Escribimos la fórmula.", r`n! \sim n^n e^{-n}\sqrt{2\pi n}`),
      paso("Leemos el símbolo: el cociente tiende a 1.", r`\frac{n!}{n^n e^{-n}\sqrt{2\pi n}} \to 1`),
    ], "Sirve para cambiar n! por algo que se simplifica."),
    duda("st-simplificar", "¿Cómo se van las potencias?", [
      paso("Cancelamos las e.", r`e^{-2n}\cdot e^{2n} = 1`),
      paso("Cancelamos las potencias de n.", r`\frac{n^{2n}\cdot n}{n^{2n + 1}} = 1`),
    ], "Solo queda el 2π."),
    duda("st-2n", "¿Cómo aplicamos Stirling a (2n)!?", [
      paso("Cambiamos n por 2n en la fórmula.", r`(2n)! \sim (2n)^{2n}e^{-2n}\sqrt{4\pi n}`),
      paso("Separamos la potencia.", r`(2n)^{2n} = 2^{2n}n^{2n}`),
    ], "Arriba y abajo se van n elevado a 2n y las e."),
    duda("st-final", "¿Cómo sale 1/√π?", [
      paso("Simplificamos las raíces.", r`\frac{\sqrt{4\pi n}}{2\pi n} = \frac{2\sqrt{\pi n}}{2\pi n} = \frac{1}{\sqrt{\pi n}}`),
      paso("Multiplicamos por √n.", r`\frac{\sqrt{n}}{\sqrt{\pi n}} = \frac{1}{\sqrt{\pi}}`),
    ], "Las potencias de 2 se van."),
  ]),
  ejercicio(7, "sumas-n-terminos", [
    duda("sn-progresion", "¿Cómo sumamos la progresión?", [
      paso("Sacamos el 3 factor común.", r`3(1 + 2 + \cdots + n)`),
      paso("Usamos la suma de los n primeros.", r`1 + 2 + \cdots + n = \frac{n(n + 1)}{2}`),
    ], "Es la suma de Gauss."),
    duda("sn-grado", "¿Por qué sale 3/2?", [
      paso("Desarrollamos arriba.", r`\frac{3n^2 + 3n}{2n^2}`),
      paso("Dividimos entre n².", r`\frac{3 + 3/n}{2} \to \frac{3}{2}`),
    ], "Mismo grado arriba y abajo: cociente de coeficientes."),
    duda("sn-factorial", "¿Por qué (n + 1)! − n! = n!·n?", [
      paso("Escribimos (n + 1)! con n!.", r`(n + 1)! = (n + 1)\,n!`),
      paso("Sacamos factor común n!.", r`(n + 1)n! - n! = n!\,n`),
    ], "Al dividir, queda (n + 1)/n."),
  ]),
  ejercicio(8, "stolz-raices", [
    duda("sr-diferencia", "¿Por qué abajo queda 2n + 1?", [
      paso("Restamos los denominadores consecutivos.", r`\left((n + 1)^2 + 1\right) - (n^2 + 1)`),
      paso("Desarrollamos.", r`n^2 + 2n + 1 - n^2 = 2n + 1`),
    ], "Arriba queda solo el término nuevo de la suma."),
    duda("sr-armonica", "¿Por qué abajo queda ln(1 + 1/n)?", [
      paso("Restamos los logaritmos.", r`\ln(n + 1) - \ln n = \ln\frac{n + 1}{n}`),
      paso("Separamos la fracción.", r`\frac{n + 1}{n} = 1 + \frac{1}{n}`),
    ], "Así podemos usar el infinitésimo."),
    duda("sr-limite", "¿Cómo sale 1?", [
      paso("Cambiamos el logaritmo por 1/n.", r`\frac{1/(n + 1)}{1/n}`),
      paso("Simplificamos.", r`\frac{n}{n + 1} \to 1`),
    ], "La suma armónica crece como ln n."),
  ]),
  ejercicio(9, "stolz-cosenos", [
    duda("sc-acotado", "¿Por qué cos(n + 1)/(2n + 1) tiende a 0?", [
      paso("Acotamos el coseno.", r`-1 \le \cos(n + 1) \le 1`),
      paso("Dividimos y hacemos el límite.", r`\left|\frac{\cos(n + 1)}{2n + 1}\right| \le \frac{1}{2n + 1} \to 0`),
    ], "Acotado entre algo que crece tiende a 0."),
    duda("sc-telescopica", "¿Por qué la suma de logaritmos es telescópica?", [
      paso("Escribimos cada término como resta.", r`\ln\frac{k + 1}{k} = \ln(k + 1) - \ln k`),
      paso("Sumamos: se cancelan los intermedios.", r`(\ln 2 - \ln 1) + (\ln 3 - \ln 2) + \cdots`),
    ], "Queda ln(n + 1) − ln 1 = ln(n + 1)."),
    duda("sc-log", "¿Cómo vemos que ln(n + 1)/n² tiende a 0?", [
      paso("Aplicamos Stolz o comparamos con n.", r`\ln(n + 1) < n + 1`),
      paso("Dividimos entre n².", r`\frac{n + 1}{n^2} \to 0`),
    ], "El logaritmo crece más despacio que cualquier potencia."),
  ]),

  // ── Suma de series ─────────────────────────────────────────────────────
  ejercicio(10, "geometricas", [
    duda("ge-formula", "¿De dónde sale a/(1 − r)?", [
      paso("Escribimos la suma parcial de la geométrica.", r`S_n = a\,\frac{1 - r^n}{1 - r}`),
      paso("Hacemos el límite con |r| < 1.", r`r^n \to 0 \Rightarrow S = \frac{a}{1 - r}`),
    ], "a es el primer término de la serie."),
    duda("ge-primer", "¿Cuál es el primer término en b)?", [
      paso("Ponemos n = 1.", r`\frac{2}{3^{0}} = 2`),
      paso("Comprobamos la razón con el siguiente.", r`\frac{2/3}{2} = \frac{1}{3}`),
    ], "Por eso la suma es 2/(1 − 1/3) = 3."),
    duda("ge-separar", "¿Cómo separamos en dos geométricas?", [
      paso("Repartimos el denominador.", r`\frac{3^n}{6^n} + \frac{2^{n - 1}}{6^n} = \left(\frac{1}{2}\right)^n + \frac{1}{2}\left(\frac{1}{3}\right)^n`),
      paso("Sumamos cada una desde n = 1.", r`\sum_{n = 1}^{\infty} \left(\tfrac{1}{2}\right)^n = 1,\quad \sum_{n = 1}^{\infty} \left(\tfrac{1}{3}\right)^n = \tfrac{1}{2}`),
    ], "1 + (1/2)·(1/2) = 5/4."),
  ]),
  ejercicio(11, "telescopicas", [
    duda("te-simples", "¿Cómo separamos 1/(n(n + 1))?", [
      paso("Buscamos A y B.", r`\frac{1}{n(n + 1)} = \frac{A}{n} + \frac{B}{n + 1}`),
      paso("Damos a n los valores 0 y −1.", r`A = 1,\quad B = -1`),
    ], "Queda una resta de dos términos consecutivos."),
    duda("te-factorizar", "¿Cómo factorizamos n² + 3n + 2?", [
      paso("Buscamos dos números que sumen 3 y multipliquen 2.", r`1 + 2 = 3,\quad 1\cdot 2 = 2`),
      paso("Escribimos los factores.", r`n^2 + 3n + 2 = (n + 1)(n + 2)`),
    ], "Con n = 1 sobrevive 1/2."),
    duda("te-sobrevive", "¿Por qué sobrevive 1/3?", [
      paso("Escribimos los primeros términos.", r`\left(\frac{1}{3} - \frac{1}{4}\right) + \left(\frac{1}{4} - \frac{1}{5}\right) + \cdots`),
      paso("Vemos qué queda en la suma parcial.", r`S_n = \frac{1}{3} - \frac{1}{n + 3} \to \frac{1}{3}`),
    ], "Multiplicamos por 2: 2/3."),
  ]),
  ejercicio(12, "telescopicas-divergentes", [
    duda("td-suma", "¿Por qué la suma parcial es √(n + 1) − 1?", [
      paso("Escribimos los primeros términos.", r`(\sqrt{2} - \sqrt{1}) + (\sqrt{3} - \sqrt{2}) + \cdots`),
      paso("Cancelamos los intermedios.", r`\sqrt{n + 1} - \sqrt{1}`),
    ], "Y la raíz va a infinito."),
    duda("td-termino", "¿No tiende a 0 el término general?", [
      paso("Calculamos el término.", r`\ln\frac{n + 1}{n} \to \ln 1 = 0`),
      paso("Recordamos que eso no basta para converger.", r`a_n \to 0\ \text{no implica}\ \sum a_n\ \text{converge}`),
    ], "Es como la armónica: términos pequeños, suma infinita."),
  ]),

  // ── Carácter de series ─────────────────────────────────────────────────
  ejercicio(13, "cociente", [
    duda("co-criterio", "¿Qué dice el criterio del cociente?", [
      paso("Calculamos el límite del cociente.", r`L = \lim \frac{a_{n + 1}}{a_n}`),
      paso("Comparamos con 1.", r`L < 1\ \text{converge};\quad L > 1\ \text{diverge}`),
    ], "Con L = 1 no decide."),
    duda("co-factorial", "¿Cómo se simplifica (n + 1)!/n!?", [
      paso("Escribimos el factorial de n + 1.", r`(n + 1)! = (n + 1)\cdot n!`),
      paso("Dividimos entre n!.", r`\frac{(n + 1)!}{n!} = n + 1`),
    ], "Por eso el factorial gana a cualquier potencia."),
    duda("co-grados", "¿Por qué tiende a 0?", [
      paso("Miramos los grados arriba y abajo.", r`\frac{n^2}{n^2\cdot n} = \frac{1}{n}`),
      paso("Hacemos el límite.", r`\frac{1}{n} \to 0`),
    ], "Abajo hay un grado más."),
  ]),
  ejercicio(14, "termino-no-cero", [
    duda("tn-necesaria", "¿Por qué basta ver el término general?", [
      paso("Recordamos la condición necesaria.", r`\sum a_n\ \text{converge} \Rightarrow a_n \to 0`),
      paso("La leemos al revés.", r`a_n\ \text{no tiende a}\ 0 \Rightarrow \sum a_n\ \text{diverge}`),
    ], "Es lo primero que conviene mirar."),
    duda("tn-e2", "¿Cómo sale e²?", [
      paso("Escribimos la base como 1 más algo.", r`\frac{n + 2}{n + 1} = 1 + \frac{1}{n + 1}`),
      paso("Multiplicamos ese algo por el exponente.", r`\frac{1}{n + 1}\cdot 2n \to 2`),
    ], "Por la regla del número e, el término tiende a e²."),
  ]),
  ejercicio(15, "raiz", [
    duda("ra-criterio", "¿Cuándo conviene la raíz?", [
      paso("Miramos si todo está elevado a algo con n.", r`a_n = (b_n)^n`),
      paso("Tomamos la raíz n-ésima.", r`\sqrt[n]{a_n} = b_n`),
    ], "Con L < 1 converge y con L > 1 diverge."),
    duda("ra-exponente", "¿Por qué el exponente es (2n + 1)/n?", [
      paso("Elevamos a 1/n.", r`\left(b_n^{2n + 1}\right)^{1/n} = b_n^{(2n + 1)/n}`),
      paso("Hacemos el límite del exponente.", r`\frac{2n + 1}{n} \to 2`),
    ], "Y la base tiende a 1/2."),
    duda("ra-e", "¿Por qué la raíz baja n² a n?", [
      paso("Dividimos el exponente entre n.", r`\frac{n^2}{n} = n`),
      paso("Reconocemos el número e.", r`\left(1 + \frac{1}{n}\right)^n \to e`),
    ], "e es mayor que 1: diverge."),
  ]),
  ejercicio(16, "alternadas", [
    duda("al-leibniz", "¿Qué pide Leibniz?", [
      paso("Comprobamos que el valor absoluto decrece.", r`\frac{1}{2(n + 1)} < \frac{1}{2n}`),
      paso("Comprobamos que tiende a 0.", r`\frac{1}{2n} \to 0`),
    ], "Con las dos cosas, la alternada converge."),
    duda("al-absoluta", "¿Por qué mirar el valor absoluto?", [
      paso("Recordamos que la convergencia absoluta implica la normal.", r`\sum |a_n|\ \text{converge} \Rightarrow \sum a_n\ \text{converge}`),
      paso("Quitamos el signo.", r`|a_n| = \frac{2}{(n + 1)!}`),
    ], "Así usamos los criterios de términos positivos."),
    duda("al-raiz", "¿Por qué (n/(n + 1))ⁿ tiende a 1/e?", [
      paso("Le damos la vuelta a la fracción.", r`\left(\frac{n}{n + 1}\right)^n = \frac{1}{\left(1 + \frac{1}{n}\right)^n}`),
      paso("Hacemos el límite.", r`\frac{1}{e} < 1`),
    ], "Converge absolutamente."),
  ]),

  // ── Series de potencias y desarrollos ──────────────────────────────────
  ejercicio(17, "radios-extremos", [
    duda("rx-radio", "¿Por qué el radio es 1/L?", [
      paso("Aplicamos el cociente a la serie con x.", r`\left|\frac{c_{n + 1}x^{n + 1}}{c_n x^n}\right| \to L|x|`),
      paso("Pedimos que sea menor que 1.", r`L|x| < 1 \Rightarrow |x| < \frac{1}{L}`),
    ], "Con L infinito solo vale x = 0."),
    duda("rx-raiz", "¿Por qué la raíz de 1/nⁿ es 1/n?", [
      paso("Escribimos la raíz como potencia.", r`\left(n^{-n}\right)^{1/n}`),
      paso("Multiplicamos los exponentes.", r`n^{-1} = \frac{1}{n}`),
    ], "Tiende a 0: el radio es infinito."),
    duda("rx-cociente", "¿Cómo sale el cociente en c)?", [
      paso("Escribimos el cociente de coeficientes.", r`\frac{(n + 1)^2}{(n + 1)!}\cdot\frac{n!}{n^2}`),
      paso("Simplificamos el factorial.", r`\frac{(n + 1)^2}{(n + 1)\,n^2} = \frac{n + 1}{n^2}`),
    ], "Tiende a 0."),
  ]),
  ejercicio(18, "radio-uno", [
    duda("ru-cociente", "¿Cómo sale L = 1?", [
      paso("Escribimos el cociente de coeficientes.", r`\frac{(n + 1)/(n + 2)}{n/(n + 1)} = \frac{(n + 1)^2}{n(n + 2)}`),
      paso("Comparamos los grados.", r`\frac{n^2 + 2n + 1}{n^2 + 2n} \to 1`),
    ], "Radio 1."),
    duda("ru-extremos", "¿Por qué los extremos no entran?", [
      paso("Ponemos x = 1 y x = −1.", r`\left|\frac{n}{n + 1}(\pm 1)^n\right| = \frac{n}{n + 1}`),
      paso("Vemos que tiende a 1, no a 0.", r`\frac{n}{n + 1} \to 1`),
    ], "Falla la condición necesaria."),
    duda("ru-cuadrado", "¿Por qué converge en los dos extremos?", [
      paso("Quitamos el signo en x = ±1.", r`\left|(-1)^n\frac{(\pm 1)^n}{n^2}\right| = \frac{1}{n^2}`),
      paso("Usamos la serie de 1/nᵖ con p = 2.", r`p = 2 > 1 \Rightarrow \text{converge}`),
    ], "Converge absolutamente en los dos."),
  ]),
  ejercicio(19, "pares-centrada", [
    duda("pc-geometrica", "¿Por qué es una geométrica?", [
      paso("Juntamos todo lo que va elevado a n.", r`(-1)^n\frac{x^{2n}}{2^n} = \left(-\frac{x^2}{2}\right)^n`),
      paso("Pedimos razón menor que 1.", r`\frac{x^2}{2} < 1 \Rightarrow x^2 < 2`),
    ], "|x| < √2."),
    duda("pc-extremos", "¿Qué pasa en ±√2?", [
      paso("Sustituimos x² = 2.", r`\left(-\frac{2}{2}\right)^n = (-1)^n`),
      paso("Vemos que el término no tiende a 0.", r`|(-1)^n| = 1`),
    ], "Diverge en los dos extremos."),
    duda("pc-centro", "¿Por qué el centro es 1?", [
      paso("Vemos que las potencias son de x − 1.", r`(x - 1)^n`),
      paso("Escribimos la condición del radio.", r`|x - 1| < 5 \Rightarrow -4 < x < 6`),
    ], "El intervalo va de 1 − 5 a 1 + 5."),
    duda("pc-extremos2", "¿Cómo quedan las series en −4 y 6?", [
      paso("Ponemos x = 6: x − 1 = 5.", r`\frac{5^n}{n\,5^n} = \frac{1}{n}`),
      paso("Ponemos x = −4: x − 1 = −5.", r`\frac{(-5)^n}{n\,5^n} = \frac{(-1)^n}{n}`),
    ], "La armónica diverge y la alternada converge."),
  ]),
  ejercicio(20, "desarrollos", [
    duda("de-exp", "¿Por qué podemos multiplicar la serie por x³⁰?", [
      paso("Multiplicamos cada término por x³⁰.", r`x^{30}\cdot\frac{x^n}{n!} = \frac{x^{n + 30}}{n!}`),
      paso("Usamos que la serie de e^x converge en todo R.", r`R = +\infty`),
    ], "Multiplicar por una potencia no cambia el radio."),
    duda("de-geometrica", "¿Por qué 1/(1 − x) es la geométrica?", [
      paso("Escribimos la suma de la geométrica de razón x.", r`1 + x + x^2 + \cdots = \frac{1}{1 - x}`),
      paso("Pedimos razón menor que 1.", r`|x| < 1`),
    ], "Es el desarrollo base del que salen muchos otros."),
    duda("de-cambio", "¿Por qué cambiamos x por −x²?", [
      paso("Escribimos el denominador como 1 menos algo.", r`1 + x^2 = 1 - (-x^2)`),
      paso("Sustituimos en la geométrica.", r`\sum (-x^2)^n = \sum (-1)^n x^{2n}`),
    ], "Vale si |x²| < 1, es decir, |x| < 1."),
  ]),
  ejercicio(21, "desarrollos-arctg", [
    duda("da-sacar", "¿Por qué sacamos el 2?", [
      paso("Sacamos factor común 2 abajo.", r`2 + x = 2\left(1 + \frac{x}{2}\right)`),
      paso("Usamos la geométrica con razón −x/2.", r`\left|\frac{x}{2}\right| < 1 \Rightarrow |x| < 2`),
    ], "La geométrica pide 1 más algo pequeño."),
    duda("da-derivada", "¿Por qué partimos de la derivada?", [
      paso("Derivamos la arcotangente.", r`(\operatorname{arctg}x)' = \frac{1}{1 + x^2}`),
      paso("Usamos el desarrollo del ejercicio anterior.", r`\sum (-1)^n x^{2n}`),
    ], "Su desarrollo ya lo tenemos."),
    duda("da-integrar", "¿Cómo integramos término a término?", [
      paso("Integramos cada potencia desde 0.", r`\int_0^x t^{2n}\,dt = \frac{x^{2n + 1}}{2n + 1}`),
      paso("Usamos que arctg 0 = 0.", r`\operatorname{arctg}x - \operatorname{arctg}0 = \operatorname{arctg}x`),
    ], "En x = ±1 queda una alternada que cumple Leibniz."),
  ]),
];

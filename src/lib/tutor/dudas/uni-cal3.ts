import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de alumno de cada ejercicio del cuaderno `cal3-ejercicios` (Tema 3, Sucesiones y
 * series; `ejercicios/uni-calc/SeriesEjercicios.tsx`). Una entrada por ejercicio, con `index` desde 0 y el paso desde 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt => ({
  id: `cal3-${id}`,
  question,
  steps,
  result: { say: result, ...(resultTex ? { tex: resultTex } : {}) },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `cal3-${slug}`,
  setId: "cal3-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_CAL3: ExerciseDoubts[] = [
  // ── Límites de sucesiones ──────────────────────────────────────────────
  ejercicio(0, "polinomios", [
    [1, duda("pol-indet", "¿Por qué no basta con sustituir?", [
      paso("Sustituimos n muy grande: arriba y abajo se hacen enormes.", r`\frac{\infty}{\infty}`),
    ], "Ese cociente puede dar cualquier cosa: hay que operar.")],
    [2, duda("pol-dividir", "¿Por qué dividimos entre n²?", [
      paso("Buscamos la mayor potencia que aparece: n².", r`n^2`),
      paso("Dividimos cada término por ella; el cociente no cambia.", r`\frac{3n^2}{n^2} = 3`),
    ], "Así los demás términos quedan con n en el denominador.")],
    [3, duda("pol-cero", "¿Por qué 1/n² tiende a 0?", [
      paso("Hacemos crecer n: el denominador se hace enorme.", r`\frac{1}{n^2} \to 0`),
    ], "Solo quedan los coeficientes principales.")],
  ]),
  ejercicio(1, "conjugado", [
    [1, duda("conj-indet", "¿Por qué no da 0?", [
      paso("Comparamos los dos términos: crecen a la par, pero no son iguales.", r`\sqrt{n^2 + 3n} > n`),
    ], "Su diferencia puede tender a cualquier número.")],
    [2, duda("conj-cuadrados", "¿Cómo sale 3n arriba?", [
      paso("Aplicamos suma por diferencia: diferencia de cuadrados.", r`(a - b)(a + b) = a^2 - b^2`),
      paso("Restamos los cuadrados.", r`(n^2 + 3n) - n^2 = 3n`),
    ], "La raíz desaparece del numerador.")],
    [3, duda("conj-raiz", "¿Por qué dentro de la raíz dividimos entre n²?", [
      paso("Metemos la n dentro de la raíz: sale al cuadrado.", r`\frac{\sqrt{n^2 + 3n}}{n} = \sqrt{\frac{n^2 + 3n}{n^2}}`),
    ], "Queda la raíz de 1 + 3/n, que tiende a 1.")],
  ]),
  ejercicio(2, "uno-infinito", [
    [1, duda("ui-base", "¿Por qué la base tiende a 1?", [
      paso("Comparamos grados: arriba y abajo son de grado 1 con coeficiente 1.", r`\frac{n + 1}{n - 2} \to \frac{1}{1}`),
    ], "Es la indeterminación 1 elevado a infinito.")],
    [2, duda("ui-formula", "¿De dónde sale la fórmula?", [
      paso("Escribimos la potencia con e y logaritmo.", r`a_n^{\,b_n} = e^{b_n \ln a_n}`),
      paso("Cambiamos ln aₙ por su equivalente, aₙ − 1.", r`\ln a_n \sim a_n - 1`),
    ], "Vale porque aₙ tiende a 1.")],
    [3, duda("ui-restar", "¿Cómo se resta 1?", [
      paso("Ponemos denominador común.", r`\frac{n + 1}{n - 2} - \frac{n - 2}{n - 2}`),
    ], "Arriba queda 3.")],
    [4, duda("ui-limite", "¿Por qué 3n/(n − 2) tiende a 3?", [
      paso("Comparamos los términos de grado 1.", r`\frac{3n}{n} = 3`),
    ], "El límite es e³.")],
  ]),
  ejercicio(3, "seno", [
    [1, duda("sen-indet", "¿Por qué es indeterminación?", [
      paso("Observamos un factor que crece y otro que tiende a 0.", r`n \to \infty,\ \operatorname{sen}\frac{2}{n} \to 0`),
    ], "Su producto puede dar cualquier cosa.")],
    [2, duda("sen-equiv", "¿Por qué podemos cambiar el seno?", [
      paso("Recordamos que el seno de algo pequeño se parece a ese algo.", r`\operatorname{sen} u \sim u,\ u \to 0`),
      paso("Comprobamos que el cambio es en un producto.", r`n \cdot \operatorname{sen}\frac{2}{n}`),
    ], "En productos y cocientes se puede.")],
    [3, duda("sen-simplificar", "¿Por qué queda 2?", [
      paso("Multiplicamos n por 2/n.", r`n \cdot \frac{2}{n} = 2`),
    ], "Ya no hay n.")],
  ]),
  ejercicio(4, "stolz", [
    [1, duda("stolz-cuando", "¿Por qué Stolz?", [
      paso("Vemos arriba una suma que no sabemos simplificar.", r`1^2 + 2^2 + \cdots + n^2`),
      paso("Comprobamos que el denominador crece sin límite y es monótono.", r`n^3 \to \infty`),
    ], "Son las condiciones del criterio.")],
    [2, duda("stolz-diferencia", "¿Por qué la diferencia es n²?", [
      paso("Restamos las dos sumas: todos los términos comunes se van.", r`(1^2 + \cdots + n^2) - (1^2 + \cdots + (n - 1)^2)`),
    ], "Solo queda el último, n².")],
    [3, duda("stolz-cubo", "¿Cómo se desarrolla (n − 1)³?", [
      paso("Usamos el cubo de una resta.", r`(n - 1)^3 = n^3 - 3n^2 + 3n - 1`),
      paso("Restamos a n³.", r`n^3 - (n^3 - 3n^2 + 3n - 1)`),
    ], "Queda 3n² − 3n + 1.")],
    [4, duda("stolz-limite", "¿Por qué 1/3?", [
      paso("Comparamos los coeficientes de n² arriba y abajo.", r`\frac{1}{3}`),
    ], "Por Stolz, el límite de partida vale lo mismo.")],
  ]),
  ejercicio(5, "recurrente", [
    [1, duda("rec-induccion", "¿Cómo funciona la inducción aquí?", [
      paso("Comprobamos el primer caso.", r`a_1 = 1 < 6`),
      paso("Suponemos aₙ < 6 y lo usamos en la recurrencia.", r`a_{n + 1} = \frac{a_n + 6}{2} < \frac{6 + 6}{2}`),
    ], "Si uno es menor que 6, el siguiente también.")],
    [2, duda("rec-creciente", "¿Cómo sale (6 − aₙ)/2?", [
      paso("Restamos aₙ a la recurrencia con denominador común.", r`\frac{a_n + 6}{2} - \frac{2a_n}{2}`),
    ], "Es positivo porque aₙ < 6.")],
    [3, duda("rec-limite", "¿Por qué podemos pasar al límite?", [
      paso("Sabemos que converge: llamamos l a su límite.", r`a_n \to l,\ a_{n + 1} \to l`),
      paso("Despejamos l.", r`2l = l + 6`),
    ], "El límite es 6.")],
  ]),
  // ── Suma de series ─────────────────────────────────────────────────────
  ejercicio(6, "geometrica", [
    [1, duda("geo-razon", "¿Cómo se ve la razón?", [
      paso("Dividimos un término entre el anterior.", r`\frac{3/4^{n + 1}}{3/4^n} = \frac{1}{4}`),
    ], "Siempre sale lo mismo: es geométrica.")],
    [2, duda("geo-primero", "¿Por qué el primer término es 3/4?", [
      paso("Sustituimos n = 1, donde empieza la serie.", r`\frac{3}{4^1}`),
    ], "No es 3: la serie no empieza en n = 0.")],
    [3, duda("geo-formula", "¿Por qué se divide entre 1 − r?", [
      paso("Recordamos la suma parcial y hacemos tender rⁿ a 0.", r`s_n = \frac{a_1(1 - r^n)}{1 - r} \to \frac{a_1}{1 - r}`),
    ], "Vale porque |r| < 1.")],
  ]),
  ejercicio(7, "dos-geometricas", [
    [1, duda("dos-separar", "¿Cómo se simplifica 2ⁿ/6ⁿ?", [
      paso("Juntamos las potencias con el mismo exponente.", r`\frac{2^n}{6^n} = \left(\frac{2}{6}\right)^n`),
    ], "2/6 es 1/3.")],
    [2, duda("dos-primera", "¿Por qué empieza en 1?", [
      paso("Sustituimos n = 0: cualquier número elevado a 0 vale 1.", r`\left(\frac{1}{3}\right)^0 = 1`),
    ], "El numerador de la fórmula es 1.")],
    [3, duda("dos-segunda", "¿Por qué suma 2?", [
      paso("Aplicamos la fórmula con r = 1/2.", r`\frac{1}{1/2}`),
    ], "1 entre 1/2 es 2.")],
    [4, duda("dos-sumar", "¿Puedo sumar las dos sumas?", [
      paso("Comprobamos que las dos series convergen.", r`\frac{1}{3},\ \frac{1}{2} < 1`),
    ], "Con las dos convergentes, la suma de la serie es la suma de sumas.")],
  ]),
  ejercicio(8, "telescopica", [
    [1, duda("tel-simples", "¿Cómo sale el 1/2?", [
      paso("Escribimos A/n + B/(n + 2) y quitamos denominadores.", r`1 = A(n + 2) + Bn`),
      paso("Damos a n los valores 0 y −2.", r`A = \frac{1}{2},\ B = -\frac{1}{2}`),
    ], "Sacamos 1/2 factor común.")],
    [2, duda("tel-cancelar", "¿Qué términos sobreviven?", [
      paso("Escribimos los primeros sumandos.", r`\left(1 - \frac{1}{3}\right) + \left(\frac{1}{2} - \frac{1}{4}\right) + \left(\frac{1}{3} - \frac{1}{5}\right) + \cdots`),
      paso("Vemos que el −1/3 se cancela con el +1/3 dos lugares después, y así todos.", r`-\frac{1}{3} + \frac{1}{3} = 0`),
    ], "Quedan 1 y 1/2 al principio y dos términos al final.")],
    [3, duda("tel-limite", "¿Por qué los del final se van?", [
      paso("Hacemos crecer n.", r`\frac{1}{n + 1},\ \frac{1}{n + 2} \to 0`),
    ], "Queda la mitad de 3/2.")],
  ]),
  // ── Carácter de series ─────────────────────────────────────────────────
  ejercicio(9, "comparacion-cuadrado", [
    [1, duda("cc-dominante", "¿Por qué nos quedamos con n y n³?", [
      paso("Miramos qué término crece más deprisa arriba y abajo.", r`n + 1 \approx n,\ n^3 + 2 \approx n^3`),
    ], "Lejos, los demás no cuentan.")],
    [2, duda("cc-limite", "¿Cómo sale 1?", [
      paso("Multiplicamos arriba por n².", r`\frac{n^3 + n^2}{n^3 + 2}`),
      paso("Comparamos los términos de grado 3.", r`\frac{n^3}{n^3} = 1`),
    ], "L es finito y no nulo.")],
    [3, duda("cc-conclusion", "¿Por qué converge?", [
      paso("Recordamos el carácter de 1/nᵖ.", r`p > 1 \Rightarrow \text{converge}`),
    ], "Con p = 2 converge, y la nuestra también.")],
  ]),
  ejercicio(10, "comparacion-armonica", [
    [1, duda("ca-raiz", "¿Por qué la raíz de n² es n?", [
      paso("Tomamos raíz de una potencia par.", r`\sqrt{n^2} = n`),
    ], "n es positivo, así que no hace falta valor absoluto.")],
    [2, duda("ca-limite", "¿Cómo sale 1?", [
      paso("Metemos n dentro de la raíz y dividimos.", r`\frac{n}{\sqrt{n^2 + n}} = \frac{1}{\sqrt{1 + 1/n}}`),
    ], "La raíz tiende a 1.")],
    [3, duda("ca-armonica", "¿Por qué diverge la armónica?", [
      paso("Agrupamos términos: cada bloque suma más de 1/2.", r`\frac{1}{3} + \frac{1}{4} > \frac{1}{2}`),
    ], "Infinitos bloques de más de 1/2 no pueden sumar un número.")],
  ]),
  ejercicio(11, "factorial-potencia", [
    [1, duda("fp-cociente", "¿Por qué el cociente y no la raíz?", [
      paso("Observamos un factorial: al dividir se simplifica casi todo.", r`\frac{n!}{(n + 1)!} = \frac{1}{n + 1}`),
    ], "La raíz de n! es difícil de calcular.")],
    [2, duda("fp-simplificar", "¿Cómo se simplifica 3ⁿ⁺¹/3ⁿ?", [
      paso("Restamos exponentes.", r`3^{n + 1 - n} = 3`),
    ], "Queda 3/(n + 1).")],
    [3, duda("fp-cero", "¿Por qué el límite es 0?", [
      paso("Dejamos fijo el numerador y hacemos crecer el denominador.", r`\frac{3}{n + 1} \to 0`),
    ], "0 es menor que 1: converge.")],
  ]),
  ejercicio(12, "factorial-nn", [
    [1, duda("fn-factorial", "¿Cómo se simplifica el factorial?", [
      paso("Escribimos (n + 1)! como (n + 1) · n!.", r`(n + 1)! = (n + 1)\,n!`),
    ], "El n! se va con el de abajo.")],
    [2, duda("fn-factor", "¿Por qué se va un n + 1?", [
      paso("Separamos un factor del denominador.", r`(n + 1)^{n + 1} = (n + 1)(n + 1)^n`),
    ], "Se simplifica con el n + 1 de arriba.")],
    [3, duda("fn-exponente", "¿Por qué tiende a 1/e?", [
      paso("Restamos 1 a la base.", r`\frac{n}{n + 1} - 1 = -\frac{1}{n + 1}`),
      paso("Multiplicamos por el exponente y pasamos al límite.", r`n \cdot \left(-\frac{1}{n + 1}\right) \to -1`),
    ], "El límite es e elevado a −1.")],
    [4, duda("fn-conclusion", "¿Por qué 1/e es menor que 1?", [
      paso("Recordamos que e vale unos 2,72.", r`e > 1 \Rightarrow \frac{1}{e} < 1`),
    ], "Por el cociente, converge.")],
  ]),
  ejercicio(13, "raiz", [
    [1, duda("raiz-quitar", "¿Por qué la raíz quita el exponente?", [
      paso("Aplicamos que la raíz n-ésima deshace la potencia n.", r`\sqrt[n]{u^n} = u`),
    ], "Vale porque la base es positiva.")],
    [2, duda("raiz-limite", "¿Cómo sale 1/3?", [
      paso("Comparamos los coeficientes de n.", r`\frac{n}{3n} = \frac{1}{3}`),
    ], "El 1 de abajo no cuenta lejos.")],
    [3, duda("raiz-conclusion", "¿Qué dice el criterio?", [
      paso("Comparamos el límite con 1.", r`\frac{1}{3} < 1`),
    ], "Menor que 1: converge.")],
  ]),
  ejercicio(14, "alternada", [
    [1, duda("alt-absoluta", "¿Por qué miramos primero sin signos?", [
      paso("Estudiamos la convergencia absoluta: si se cumple, acabamos.", r`\sum \frac{1}{\sqrt{n}}`),
      paso("Comparamos p con 1.", r`p = \frac{1}{2} \le 1`),
    ], "Sin signos diverge: no es absolutamente convergente.")],
    [2, duda("alt-decrece", "¿Por qué decrece?", [
      paso("Comparamos dos términos seguidos.", r`\sqrt{n + 1} > \sqrt{n} \Rightarrow \frac{1}{\sqrt{n + 1}} < \frac{1}{\sqrt{n}}`),
    ], "Y tiende a 0 porque la raíz crece sin límite.")],
    [3, duda("alt-condicional", "¿Qué significa condicionalmente?", [
      paso("Juntamos las dos conclusiones: con signos converge y sin ellos no.", r`\sum a_n\ \text{converge},\ \sum |a_n|\ \text{no}`),
    ], "Eso es la convergencia condicional.")],
  ]),
  // ── Series de potencias y desarrollos ──────────────────────────────────
  ejercicio(15, "intervalo-medio", [
    [1, duda("im-raiz-n", "¿Por qué la raíz n-ésima de n tiende a 1?", [
      paso("Escribimos con exponencial y logaritmo.", r`\sqrt[n]{n} = e^{\ln n / n}`),
      paso("Usamos que ln n / n tiende a 0.", r`e^{0} = 1`),
    ], "Queda L = 1/2.")],
    [2, duda("im-radio", "¿Por qué R es 1/L?", [
      paso("Aplicamos la raíz al término con x.", r`\sqrt[n]{\frac{|x|^n}{n\,2^n}} \to \frac{|x|}{2}`),
      paso("Imponemos que sea menor que 1.", r`|x| < 2`),
    ], "El radio es 2.")],
    [3, duda("im-derecho", "¿Cómo queda la serie en x = 2?", [
      paso("Sustituimos x = 2: las potencias de 2 se van.", r`\frac{2^n}{n\,2^n} = \frac{1}{n}`),
    ], "Es la armónica: diverge.")],
    [4, duda("im-izquierdo", "¿Y en x = −2?", [
      paso("Sustituimos x = −2.", r`\frac{(-2)^n}{n\,2^n} = \frac{(-1)^n}{n}`),
      paso("Comprobamos Leibniz: 1/n decrece y tiende a 0.", r`\frac{1}{n} \to 0`),
    ], "Converge: el −2 entra.")],
  ]),
  ejercicio(16, "intervalo-abierto", [
    [1, duda("ia-raiz", "¿Cómo sale 1/3?", [
      paso("Separamos las dos raíces.", r`\sqrt[n]{n} \cdot \sqrt[n]{\frac{1}{3^n}}`),
      paso("Pasamos al límite: la primera tiende a 1 y la segunda es 1/3.", r`1 \cdot \frac{1}{3}`),
    ], "L = 1/3.")],
    [2, duda("ia-radio", "¿Por qué R = 3?", [
      paso("Invertimos L.", r`R = \frac{1}{1/3}`),
    ], "El centro es 0.")],
    [3, duda("ia-extremos", "¿Por qué no convergen en los extremos?", [
      paso("Sustituimos x = 3 y simplificamos.", r`\frac{n\,3^n}{3^n} = n`),
      paso("Comprobamos la condición necesaria: n no tiende a 0.", r`n \to \infty`),
    ], "En x = −3 pasa lo mismo con |n|.")],
  ]),
  ejercicio(17, "desarrollo-geometrica", [
    [1, duda("dg-factor", "¿Por qué sacamos el 2?", [
      paso("Buscamos la forma 1 + u, que sabemos desarrollar.", r`2 + x = 2\left(1 + \frac{x}{2}\right)`),
    ], "Queda u = x/2.")],
    [2, duda("dg-serie", "¿De dónde sale 1/(1 + u)?", [
      paso("Usamos la geométrica de razón −u.", r`\frac{1}{1 - (-u)} = \sum (-u)^n`),
    ], "Vale para |u| < 1.")],
    [3, duda("dg-potencia", "¿Por qué sale 2ⁿ⁺¹?", [
      paso("Elevamos x/2 a n.", r`\left(\frac{x}{2}\right)^n = \frac{x^n}{2^n}`),
      paso("Multiplicamos por el 1/2 de fuera.", r`\frac{1}{2} \cdot \frac{1}{2^n} = \frac{1}{2^{n + 1}}`),
    ], "Es el coeficiente de cada término.")],
    [4, duda("dg-intervalo", "¿Cómo sale (−2; 2)?", [
      paso("Despejamos x de la condición.", r`\left|\frac{x}{2}\right| < 1 \Rightarrow |x| < 2`),
    ], "En los extremos el término no tiende a 0.")],
  ]),
  ejercicio(18, "desarrollo-derivada", [
    [1, duda("dd-derivada", "¿Por qué es la derivada de 1/(1 − x)?", [
      paso("Derivamos (1 − x) elevado a −1 con la cadena.", r`-(1 - x)^{-2} \cdot (-1)`),
    ], "Los dos signos menos se cancelan.")],
    [2, duda("dd-geometrica", "¿Por qué |x| < 1?", [
      paso("Recordamos que la geométrica converge con razón menor que 1 en valor absoluto.", r`|x| < 1`),
    ], "Es el intervalo (−1; 1).")],
    [3, duda("dd-termino", "¿Por qué la suma empieza en 1?", [
      paso("Derivamos el primer término: es constante.", r`(x^0)' = 0`),
      paso("Derivamos los demás.", r`(x^n)' = n\,x^{n - 1}`),
    ], "El término de n = 0 desaparece.")],
  ]),
  ejercicio(19, "arcotangente", [
    [1, duda("at-serie", "¿De dónde sale la serie de arctg?", [
      paso("Integramos la geométrica de 1/(1 + x²) término a término.", r`\int \sum (-1)^n x^{2n}\,dx = \sum \frac{(-1)^n x^{2n + 1}}{2n + 1}`),
    ], "La constante es 0 porque arctg 0 = 0.")],
    [2, duda("at-x1", "¿Por qué x = 1?", [
      paso("Sustituimos x = 1: todas las potencias valen 1.", r`1^{2n + 1} = 1`),
    ], "Queda justo nuestra serie.")],
    [3, duda("at-extremo", "¿Por qué hace falta comprobar que converge?", [
      paso("Notamos que x = 1 es el extremo del intervalo, donde el radio no dice nada.", r`R = 1`),
      paso("Aplicamos Leibniz: los términos decrecen y tienden a 0.", r`\frac{1}{2n + 1} \to 0`),
    ], "Al converger en el extremo, la serie sigue sumando arctg 1.")],
    [4, duda("at-valor", "¿Por qué arctg 1 = π/4?", [
      paso("Buscamos el ángulo cuya tangente vale 1.", r`\operatorname{tg} \frac{\pi}{4} = 1`),
    ], "Es el ángulo de 45 grados.")],
  ]),
];

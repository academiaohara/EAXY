import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 3. Sucesiones y series: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_3: TestDoubts = {
  "c3-limite-def": [
    { at: 1, doubts: [duda("c3-ld-resta", "¿Cómo sale 1/n?", [
      { say: "Restamos 1 con denominador común.", tex: r`\frac{n + 1}{n} - \frac{n}{n} = \frac{1}{n}` },
      { say: "Comprobamos el signo: n es positivo.", tex: r`\frac{1}{n} > 0` },
    ], "Es positivo, así que el valor absoluto no cambia nada.")] },
    { at: 2, doubts: [duda("c3-ld-despejar", "¿Por qué n > 20 da n₀ = 20?", [
      { say: "Invertimos la desigualdad al pasar n arriba.", tex: r`n > \frac{1}{0{,}05} = 20` },
      { say: "Comprobamos el término 20: queda justo en el borde.", tex: r`\frac{1}{20} = 0{,}05` },
    ], "Desde el 21 todos cumplen, y eso es n > 20.")] },
  ],
  "c3-oscilante": [
    { at: 1, doubts: [duda("c3-os-pares", "¿Por qué los pares tienden a 1?", [
      { say: "Con n par el signo es positivo y queda un cociente de grados iguales.", tex: r`\frac{2k}{2k + 1} \to 1` },
      { say: "Hacemos lo mismo con los impares: el signo es negativo.", tex: r`-\frac{2k + 1}{2k + 2} \to -1` },
    ], "Los pares se acercan a 1 por debajo.")] },
    { at: 2, doubts: [duda("c3-os-unico", "¿Por qué dos límites distintos impiden el límite?", [
      { say: "Recordamos que, si hay límite, todas las subsucesiones tienden a él.", tex: r`a_n \to l \Rightarrow a_{2k} \to l,\ a_{2k + 1} \to l` },
      { say: "Comparamos: aquí dan 1 y −1.", tex: r`1 \ne -1` },
    ], "No puede haber un único número al que se acerquen todos.")] },
  ],
  "c3-monotona": [
    { at: 1, doubts: [duda("c3-mo-teorema", "¿Por qué converge?", [
      { say: "Observamos que crece y no puede pasar de 5: se va amontonando bajo algún techo.", tex: r`a_1 \le a_2 \le \cdots \le 5` },
      { say: "Tomamos el menor de los techos: el supremo.", tex: r`l = \sup a_n` },
    ], "La sucesión tiende a ese supremo.")] },
    { at: 2, doubts: [duda("c3-mo-cota", "¿Por qué no tiene que ser 5?", [
      { say: "Buscamos un ejemplo creciente y menor que 5.", tex: r`2 - \frac{1}{n}` },
      { say: "Calculamos su límite.", tex: r`2 - \frac{1}{n} \to 2` },
    ], "La cota es un techo, no tiene por qué ser el más bajo.")] },
  ],
  "c3-recurrente": [
    { at: 1, doubts: [duda("c3-re-limite", "¿Por qué podemos poner l a los dos lados?", [
      { say: "Suponemos que converge: un término y el siguiente tienden al mismo l.", tex: r`a_n \to l,\ a_{n + 1} \to l` },
      { say: "Elevamos al cuadrado para quitar la raíz.", tex: r`l^2 = 3l` },
    ], "La raíz es continua y se puede pasar al límite dentro.")] },
    { at: 2, doubts: [duda("c3-re-descartar", "¿Por qué descartamos 0?", [
      { say: "Calculamos los primeros términos.", tex: r`a_1 = 1,\ a_2 = \sqrt{3} \approx 1{,}73` },
      { say: "Vemos que crecen: no bajan hacia 0.", tex: r`a_n \ge 1` },
    ], "Solo puede tender a 3.")] },
  ],
  "c3-numero-e": [
    { at: 1, doubts: [duda("c3-ne-indet", "¿Por qué no da 1?", [
      { say: "Observamos que la base tiende a 1, pero el exponente crece sin límite.", tex: r`1 + \frac{1}{2n} \to 1,\ n \to \infty` },
      { say: "Probamos un caso: con n = 100 la base es 1,005 y el resultado ya pasa de 1,6.", tex: r`1{,}005^{100} \approx 1{,}65` },
    ], "Un número algo mayor que 1 elevado a mucho puede no dar 1.")] },
    { at: 2, doubts: [duda("c3-ne-exponente", "¿Cómo sale 1/2?", [
      { say: "Restamos 1 a la base.", tex: r`a_n - 1 = \frac{1}{2n}` },
      { say: "Multiplicamos por el exponente.", tex: r`n \cdot \frac{1}{2n} = \frac{1}{2}` },
    ], "e elevado a 1/2 es la raíz de e.")] },
  ],
  "c3-stolz": [
    { at: 1, doubts: [duda("c3-st-diferencias", "¿De dónde salen n y 2n − 1?", [
      { say: "Restamos dos sumas seguidas: queda el último término.", tex: r`(1 + \cdots + n) - (1 + \cdots + (n - 1)) = n` },
      { say: "Restamos dos cuadrados seguidos.", tex: r`n^2 - (n - 1)^2 = 2n - 1` },
    ], "Stolz cambia el cociente por el de las diferencias.")] },
    { at: 2, doubts: [duda("c3-st-limite", "¿Por qué 1/2?", [
      { say: "Comparamos los coeficientes de n.", tex: r`\frac{n}{2n} = \frac{1}{2}` },
      { say: "Comprobamos con la fórmula de la suma.", tex: r`\frac{n(n + 1)}{2n^2} \to \frac{1}{2}` },
    ], "Coincide con que la suma de 1 a n es n(n + 1)/2.")] },
  ],
  "c3-condicion": [
    { at: 1, doubts: [duda("c3-co-necesaria", "¿Por qué si converge el término tiende a 0?", [
      { say: "Escribimos el término como diferencia de dos sumas parciales.", tex: r`a_n = s_n - s_{n - 1}` },
      { say: "Pasamos al límite: las dos tienden a la suma.", tex: r`S - S = 0` },
    ], "Por eso es una condición necesaria.")] },
    { at: 2, doubts: [duda("c3-co-ejemplos", "¿Cómo puede diverger si los términos tienden a 0?", [
      { say: "Agrupamos los términos de la armónica en bloques.", tex: r`\frac{1}{3} + \frac{1}{4} > \frac{1}{2};\quad \frac{1}{5} + \cdots + \frac{1}{8} > \frac{1}{2}` },
      { say: "Comprobamos que el término sí tiende a 0.", tex: r`\frac{1}{n} \to 0` },
    ], "Infinitos bloques de más de 1/2 crecen sin límite.")] },
  ],
  "c3-geometrica": [
    { at: 1, doubts: [duda("c3-ge-primero", "¿Por qué el primer término es 1/9?", [
      { say: "Sustituimos n = 2, donde empieza la suma.", tex: r`\left(\frac{1}{3}\right)^2 = \frac{1}{9}` },
      { say: "Calculamos la razón dividiendo dos términos seguidos.", tex: r`r = \frac{1}{3}` },
    ], "La fórmula usa el primer término que se suma.")] },
    { at: 2, doubts: [duda("c3-ge-dividir", "¿Cómo se divide 1/9 entre 2/3?", [
      { say: "Multiplicamos por la inversa.", tex: r`\frac{1}{9} \cdot \frac{3}{2} = \frac{3}{18}` },
      { say: "Simplificamos.", tex: r`\frac{3}{18} = \frac{1}{6}` },
    ], "La suma es 1/6.")] },
  ],
  "c3-armonica": [
    { at: 1, doubts: [duda("c3-ar-integral", "¿Por qué se puede usar la integral?", [
      { say: "Comprobamos que 1/x elevado a p es positiva y decreciente para p > 0.", tex: r`f(x) = \frac{1}{x^p}` },
      { say: "Comparamos los términos con el área bajo la curva.", tex: r`f(n) = \frac{1}{n^p}` },
    ], "Serie e integral tienen el mismo carácter.")] },
    { at: 2, doubts: [duda("c3-ar-p1", "¿Por qué con p = 1 diverge?", [
      { say: "Integramos 1/x: sale el logaritmo.", tex: r`\int_1^{b} \frac{dx}{x} = \ln b` },
      { say: "Hacemos crecer b.", tex: r`\ln b \to \infty` },
    ], "La integral diverge y la serie también.")] },
  ],
  "c3-comparacion": [
    { at: 1, doubts: [duda("c3-cm-grados", "¿Cómo sale 3/2?", [
      { say: "Escribimos la raíz como potencia.", tex: r`\sqrt{n} = n^{1/2}` },
      { say: "Restamos los grados.", tex: r`2 - \frac{1}{2} = \frac{3}{2}` },
    ], "El término se parece a 1 entre n elevado a 3/2.")] },
    { at: 2, doubts: [duda("c3-cm-limite", "¿Por qué el cociente tiende a 1?", [
      { say: "Multiplicamos las potencias de arriba.", tex: r`n^{1/2} \cdot n^{3/2} = n^2` },
      { say: "Comparamos con n² + 1.", tex: r`\frac{n^2}{n^2 + 1} \to 1` },
    ], "Mismo carácter que la de p = 3/2.")] },
  ],
  "c3-cociente": [
    { at: 1, doubts: [duda("c3-cc-factorial", "¿Cómo se simplifica el factorial?", [
      { say: "Escribimos (n + 1)! como (n + 1) · n!.", tex: r`(n + 1)! = (n + 1)\,n!` },
      { say: "Restamos exponentes en las potencias de 2.", tex: r`\frac{2^{n + 1}}{2^n} = 2` },
    ], "Queda 2 entre n + 1.")] },
    { at: 2, doubts: [duda("c3-cc-cero", "¿Por qué el límite es 0?", [
      { say: "Dejamos fijo el 2 y hacemos crecer el denominador.", tex: r`\frac{2}{n + 1} \to 0` },
      { say: "Comparamos con 1, como pide el criterio.", tex: r`0 < 1` },
    ], "0 es menor que 1: la serie converge.")] },
  ],
  "c3-raiz": [
    { at: 1, doubts: [duda("c3-ra-elegir", "¿Por qué la raíz?", [
      { say: "Observamos que todo el término está elevado a n.", tex: r`a_n = \left(\frac{2n + 1}{n + 3}\right)^n` },
      { say: "Aplicamos la raíz n-ésima.", tex: r`\sqrt[n]{u^n} = u` },
    ], "La raíz n-ésima deja solo la base.")] },
    { at: 2, doubts: [duda("c3-ra-limite", "¿Por qué tiende a 2?", [
      { say: "Comparamos los coeficientes de n.", tex: r`\frac{2n}{n} = 2` },
      { say: "Comparamos con 1, como pide el criterio.", tex: r`2 > 1` },
    ], "Mayor que 1: diverge.")] },
  ],
  "c3-leibniz": [
    { at: 1, doubts: [duda("c3-le-absoluta", "¿Por qué quitamos los signos?", [
      { say: "Tomamos valor absoluto a cada término.", tex: r`\left|\frac{(-1)^n}{n}\right| = \frac{1}{n}` },
      { say: "Comparamos con la armónica: es la misma.", tex: r`\sum \frac{1}{n}` },
    ], "Así se estudia la convergencia absoluta.")] },
    { at: 2, doubts: [duda("c3-le-criterio", "¿Qué pide el criterio de Leibniz?", [
      { say: "Comprobamos que los términos sin signo decrecen.", tex: r`\frac{1}{n + 1} < \frac{1}{n}` },
      { say: "Comprobamos que tienden a 0.", tex: r`\frac{1}{n} \to 0` },
    ], "Con las dos condiciones, la alternada converge.")] },
  ],
  "c3-error": [
    { at: 1, doubts: [duda("c3-er-cota", "¿Por qué el error es el primer término no sumado?", [
      { say: "Observamos que las sumas parciales saltan a un lado y otro de la suma.", tex: r`S_n,\ S_{n + 1}` },
      { say: "Medimos el salto: es justo el término siguiente.", tex: r`|S_{n + 1} - S_n| = a_{n + 1}` },
    ], "La suma queda entre dos parciales seguidas.")] },
    { at: 2, doubts: [duda("c3-er-despejar", "¿Cómo se despeja?", [
      { say: "Invertimos: el cuadrado tiene que pasar de 100.", tex: r`(n + 1)^2 > 100` },
      { say: "Tomamos raíz.", tex: r`n + 1 > 10 \Rightarrow n \ge 10` },
    ], "Con 10 términos la cota es 1/121.")] },
  ],
  "c3-radio": [
    { at: 1, doubts: [duda("c3-rd-raiz", "¿Por qué la raíz n-ésima de n tiende a 1?", [
      { say: "Escribimos la raíz con exponencial y logaritmo.", tex: r`\sqrt[n]{n} = e^{\ln n / n}` },
      { say: "Comparamos: ln n crece mucho más despacio que n.", tex: r`\frac{\ln n}{n} \to 0` },
    ], "e elevado a 0 es 1.")] },
    { at: 2, doubts: [duda("c3-rd-inverso", "¿Por qué el radio es el inverso?", [
      { say: "Aplicamos la raíz al término con x.", tex: r`\sqrt[n]{\frac{n\,|x|^n}{5^n}} \to \frac{|x|}{5}` },
      { say: "Imponemos que sea menor que 1.", tex: r`|x| < 5` },
    ], "Converge para |x| menor que 5.")] },
  ],
  "c3-extremos": [
    { at: 1, doubts: [duda("c3-ex-radio", "¿Por qué el radio es 1?", [
      { say: "Calculamos la raíz n-ésima de 1/n.", tex: r`\frac{1}{\sqrt[n]{n}} \to 1` },
      { say: "Invertimos L.", tex: r`R = \frac{1}{L} = 1` },
    ], "L = 1, así que R = 1.")] },
    { at: 2, doubts: [duda("c3-ex-extremos", "¿Por qué hay que mirar los extremos aparte?", [
      { say: "Recordamos que en |x| = R el criterio da límite 1 y no decide.", tex: r`l = 1` },
      { say: "Sustituimos cada extremo y estudiamos la serie numérica.", tex: r`x = 1:\ \sum \frac{1}{n}` },
    ], "En cada extremo puede pasar una cosa distinta.")] },
  ],
  "c3-coeficiente": [
    { at: 1, doubts: [duda("c3-cf-derivar", "¿Por qué desaparecen los términos de grado menor?", [
      { say: "Derivamos x² tres veces: a la tercera da 0.", tex: r`(x^2)''' = 0` },
      { say: "Derivamos x³ tres veces: queda una constante.", tex: r`(x^3)''' = 6` },
    ], "Los de grado mayor llevan x y se anulan en 0.")] },
    { at: 2, doubts: [duda("c3-cf-despejar", "¿Por qué dividimos entre 6?", [
      { say: "Calculamos 3!.", tex: r`3! = 3 \cdot 2 \cdot 1 = 6` },
      { say: "Despejamos el coeficiente.", tex: r`a_3 = \frac{f'''(0)}{3!}` },
    ], "Es la fórmula general: el coeficiente de grado n es la derivada n-ésima en 0 entre n!.")] },
  ],
  "c3-desarrollo": [
    { at: 1, doubts: [duda("c3-de-razon", "¿Por qué la razón es −x²?", [
      { say: "Escribimos la suma como resta.", tex: r`1 + x^2 = 1 - (-x^2)` },
      { say: "Aplicamos la geométrica con u = −x².", tex: r`\frac{1}{1 - u} = \sum u^n` },
    ], "Así tiene la forma 1/(1 − u).")] },
    { at: 2, doubts: [duda("c3-de-signo", "¿Cómo se separa el signo?", [
      { say: "Elevamos el producto a n.", tex: r`(-x^2)^n = (-1)^n (x^2)^n` },
      { say: "Multiplicamos exponentes.", tex: r`(x^2)^n = x^{2n}` },
    ], "Solo aparecen potencias pares.")] },
  ],
  "c3-exponencial": [
    { at: 1, doubts: [duda("c3-xp-cociente", "¿Cómo se simplifica el cociente?", [
      { say: "Restamos exponentes en las potencias de |x|.", tex: r`\frac{|x|^{n + 1}}{|x|^n} = |x|` },
      { say: "Simplificamos los factoriales.", tex: r`\frac{n!}{(n + 1)!} = \frac{1}{n + 1}` },
    ], "Para x fijo, |x|/(n + 1) tiende a 0.")] },
    { at: 2, doubts: [duda("c3-xp-resto", "¿Por qué hace falta el resto?", [
      { say: "Notamos que converger no basta: hay que saber que converge a la exponencial.", tex: r`\sum \frac{x^n}{n!} = e^x\ ?` },
      { say: "Acotamos el resto de Lagrange: el factorial gana a la potencia.", tex: r`\frac{e^{c}\,|x|^{n + 1}}{(n + 1)!} \to 0` },
    ], "El resto tiende a 0 para todo x.")] },
  ],
};

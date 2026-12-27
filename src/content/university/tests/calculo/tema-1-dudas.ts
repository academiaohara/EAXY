import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;

/** Tema 1. Funciones de una variable: «¿por qué?» de cada paso, por id de pregunta. */
export const DUDAS_TEMA_1: TestDoubts = {
  "c1-valor-absoluto": [
    { at: 1, doubts: [duda("c1-va-distancia", "¿Por qué el valor absoluto es una distancia?", [
      { say: "Restamos los dos números: el signo depende de cuál es mayor.", tex: r`5 - 3 = 2;\quad 1 - 3 = -2` },
      { say: "El valor absoluto quita el signo y deja lo que los separa en la recta.", tex: r`|5 - 3| = |1 - 3| = 2` },
    ], "|x − 3| es lo que separa x del 3, hacia un lado o hacia el otro.")] },
    { at: 2, doubts: [duda("c1-va-abierto", "¿Por qué no entran el 1 y el 5?", [
      { say: "Sustituimos x = 5 en la desigualdad.", tex: r`|5 - 3| = 2` },
      { say: "Comprobamos que 2 no es menor que 2.", tex: r`2 < 2\ \text{es falso}` },
    ], "Con «menor o igual» sí entrarían y el intervalo sería cerrado.")] },
  ],
  "c1-acumulacion": [
    { at: 1, doubts: [duda("c1-ac-entorno", "¿Cómo vemos que hay puntos de A en cualquier entorno de 0?", [
      { say: "Tomamos un radio δ positivo, por pequeño que sea.", tex: r`\delta > 0` },
      { say: "Elegimos un n mayor que 1 entre δ: a partir de ahí, todos los 1/n caen dentro.", tex: r`n > \frac{1}{\delta} \Rightarrow \frac{1}{n} < \delta` },
    ], "Y como hay infinitos n así, hay infinitos puntos de A en el entorno.")] },
    { at: 2, doubts: [duda("c1-ac-cerrado", "¿Por qué A no es cerrado?", [
      { say: "Recordamos que un cerrado contiene todos sus puntos de acumulación.", tex: r`x \in A' \Rightarrow x \in A` },
      { say: "Vemos que 0 es de acumulación y no está en A.", tex: r`0 \in A',\ 0 \notin A` },
    ], "Le falta el 0; si se lo añadimos, sí es cerrado.")] },
  ],
  "c1-impar": [
    { at: 1, doubts: [duda("c1-im-grafica", "¿Qué se ve en la gráfica de una función impar?", [
      { say: "Tomamos un punto (x; f(x)) de la gráfica.", tex: r`(x;\ f(x))` },
      { say: "Si es impar, también está el punto (−x; −f(x)), su simétrico respecto del origen.", tex: r`(-x;\ -f(x))` },
    ], "La gráfica es simétrica respecto del origen; las pares lo son respecto del eje vertical.")] },
    { at: 2, doubts: [duda("c1-im-otras", "¿Por qué |x| + x³ no es impar?", [
      { say: "Cambiamos x por −x.", tex: r`|-x| + (-x)^3 = |x| - x^3` },
      { say: "Comparamos con −f(x): el valor absoluto no cambia de signo.", tex: r`|x| - x^3 \ne -|x| - x^3` },
    ], "Mezcla una parte par y otra impar: no es ni par ni impar.")] },
  ],
  "c1-inyectiva": [
    { at: 1, doubts: [duda("c1-iny-def", "¿Qué significa inyectiva?", [
      { say: "Pedimos que valores distintos de x den valores distintos de f.", tex: r`a \ne b \Rightarrow f(a) \ne f(b)` },
      { say: "Probamos con 1 y 3, a los dos lados del vértice.", tex: r`f(1) = f(3) = 1` },
    ], "En toda la recta no es inyectiva: dos x dan el mismo valor.")] },
    { at: 2, doubts: [duda("c1-iny-otra", "¿Valdría la otra rama?", [
      { say: "Tomamos x ≤ 2: ahí la función es estrictamente decreciente.", tex: r`x \le 2` },
      { say: "Despejamos con la raíz negativa.", tex: r`f^{-1}(y) = 2 - \sqrt{y}` },
    ], "También vale; la pregunta solo ofrece la rama de la derecha.")] },
  ],
  "c1-arcoseno": [
    { at: 1, doubts: [duda("c1-as-seno", "¿Por qué el seno de 3π/4 es raíz de 2 entre 2?", [
      { say: "Vemos que 3π/4 es π menos π/4.", tex: r`\frac{3\pi}{4} = \pi - \frac{\pi}{4}` },
      { say: "Usamos que el seno de π menos un ángulo es el seno del ángulo.", tex: r`\operatorname{sen}(\pi - \alpha) = \operatorname{sen} \alpha` },
    ], "Así que vale lo mismo que el seno de π/4.")] },
    { at: 2, doubts: [duda("c1-as-rango", "¿Por qué el arcoseno no devuelve 3π/4?", [
      { say: "Recordamos que el seno no es inyectivo: muchos ángulos tienen el mismo seno.", tex: r`\operatorname{sen} \frac{\pi}{4} = \operatorname{sen} \frac{3\pi}{4}` },
      { say: "Para invertirlo, nos quedamos con el tramo donde es creciente.", tex: r`\operatorname{arcsen}: [-1;\,1] \to \left[-\frac{\pi}{2};\,\frac{\pi}{2}\right]` },
    ], "El arcoseno solo da ángulos de ese intervalo.")] },
  ],
  "c1-hiperbolicas": [
    { at: 1, doubts: [duda("c1-hi-def", "¿Por qué se llaman seno y coseno?", [
      { say: "Ponemos x = cosh t e y = senh t.", tex: r`x = \cosh t;\quad y = \operatorname{senh} t` },
      { say: "Por esta misma identidad, el punto recorre una hipérbola, como el seno y el coseno recorren una circunferencia.", tex: r`x^2 - y^2 = 1` },
    ], "La identidad es la versión hiperbólica de sen² + cos² = 1.")] },
    { at: 2, doubts: [duda("c1-hi-cuadrado", "¿Cómo sale el cuadrado de la suma?", [
      { say: "Desarrollamos el cuadrado de una suma.", tex: r`(e^{x} + e^{-x})^2 = e^{2x} + 2\,e^{x}e^{-x} + e^{-2x}` },
      { say: "Usamos que el producto de las dos exponenciales es 1.", tex: r`e^{x}\,e^{-x} = e^{0} = 1` },
    ], "Por eso el doble producto es 2.")] },
  ],
  "c1-epsilon": [
    { at: 1, doubts: [duda("c1-ep-orden", "¿Por qué importa el orden?", [
      { say: "Leemos la definición como un reto: nos dan un ε y respondemos con un δ.", tex: r`\varepsilon \to \delta` },
      { say: "Si eligiéramos antes δ, bastaría con tomar un ε grande y cualquier función parecería tener límite.", tex: r`\varepsilon\ \text{grande} \Rightarrow \text{siempre se cumple}` },
    ], "El límite exige acertar para toda tolerancia, por pequeña que sea.")] },
    { at: 2, doubts: [duda("c1-ep-fa", "¿Por qué no importa f(a)?", [
      { say: "Pensamos en una función con un hueco: no está definida en a.", tex: r`f(x) = \frac{x^2 - 1}{x - 1},\ a = 1` },
      { say: "Cerca de 1 vale x + 1, que se acerca a 2, aunque f(1) no exista.", tex: r`\lim_{x \to 1} f(x) = 2` },
    ], "El límite mira alrededor de a; que coincida con f(a) es la continuidad.")] },
  ],
  "c1-lateral": [
    { at: 1, doubts: [duda("c1-la-abs", "¿Por qué el valor absoluto de un negativo es −x?", [
      { say: "Tomamos un ejemplo, x = −3.", tex: r`|-3| = 3` },
      { say: "Escribimos 3 como el opuesto de x.", tex: r`3 = -(-3) = -x` },
    ], "Para x negativo, −x es positivo.")] },
    { at: 2, doubts: [duda("c1-la-total", "¿Existe el límite en 0 sin lateral?", [
      { say: "Calculamos el lateral por la derecha: ahí |x| = x.", tex: r`\lim_{x \to 0^+} \frac{x}{x} = 1` },
      { say: "Comparamos los dos laterales.", tex: r`-1 \ne 1` },
    ], "Los laterales no coinciden: el límite en 0 no existe.")] },
  ],
  "c1-equivalente": [
    { at: 1, doubts: [duda("c1-eq-origen", "¿De dónde sale que ln(1 + u) se parece a u?", [
      { say: "Escribimos el desarrollo de Taylor del logaritmo.", tex: r`\ln(1 + u) = u - \frac{u^2}{2} + \frac{u^3}{3} - \cdots` },
      { say: "Cuando u es pequeño, nos quedamos con el primer término.", tex: r`\lim_{u \to 0} \frac{\ln(1 + u)}{u} = 1` },
    ], "Dos infinitésimos son equivalentes si su cociente tiende a 1.")] },
    { at: 2, doubts: [duda("c1-eq-9", "¿Por qué no 9x²?", [
      { say: "Vemos que el 3 multiplica a x², no está elevado al cuadrado.", tex: r`3x^2 \ne (3x)^2` },
      { say: "Sustituimos u tal cual, sin elevar nada.", tex: r`u = 3x^2` },
    ], "9x² saldría de (3x)².")] },
  ],
  "c1-bolzano": [
    { at: 1, doubts: [duda("c1-bo-hipotesis", "¿Qué pasa si f no es continua?", [
      { say: "Tomamos una función que salta de 3 a −1 sin pasar por los valores de en medio.", tex: r`f(x) = 3\ (x < 1);\quad f(x) = -1\ (x \ge 1)` },
      { say: "Cambia de signo y nunca vale 0.", tex: r`f(x) \ne 0` },
    ], "Sin continuidad, Bolzano no asegura nada.")] },
    { at: 2, doubts: [duda("c1-bo-cuantas", "¿Por qué no exactamente una?", [
      { say: "Dibujamos una función que baja, sube y vuelve a bajar entre 0 y 2.", tex: r`f(0) > 0,\ f(2) < 0` },
      { say: "Puede cortar el eje tres veces con los mismos datos.", tex: r`f(c_1) = f(c_2) = f(c_3) = 0` },
    ], "Para la unicidad hace falta algo más, como que f sea monótona.")] },
  ],
  "c1-weierstrass": [
    { at: 1, doubts: [duda("c1-we-cerrado", "¿Por qué hace falta que el intervalo sea cerrado?", [
      { say: "Tomamos f(x) = x en (0; 1): se acerca a 1 tanto como queramos.", tex: r`x \to 1^-` },
      { say: "Pero nunca vale 1, porque el 1 no está en el intervalo.", tex: r`\sup = 1,\ \text{no se alcanza}` },
    ], "Sin los extremos, el máximo puede escaparse por ellos.")] },
    { at: 2, doubts: [duda("c1-we-minimo", "¿Tiene mínimo 1/x en (0; 1]?", [
      { say: "Vemos que 1/x es decreciente: el menor valor está en el extremo derecho.", tex: r`f(1) = 1` },
      { say: "Comprobamos que el 1 sí está en el intervalo.", tex: r`1 \in (0;\,1]` },
    ], "Sí: el mínimo es 1, en x = 1. Le falta el máximo.")] },
  ],
  "c1-pico": [
    { at: 1, doubts: [duda("c1-pi-tramos", "¿Cómo se escribe |x − 1| a trozos?", [
      { say: "Separamos según el signo de lo de dentro.", tex: r`x - 1 \ge 0 \iff x \ge 1` },
      { say: "Escribimos cada tramo.", tex: r`f(x) = 1 - x\ (x < 1);\quad f(x) = x - 1\ (x \ge 1)` },
    ], "Los dos tramos valen 0 en x = 1: se juntan.")] },
    { at: 2, doubts: [duda("c1-pi-laterales", "¿Cómo salen −1 y 1?", [
      { say: "Derivamos cada tramo.", tex: r`(1 - x)' = -1;\quad (x - 1)' = 1` },
      { say: "Son las pendientes de las dos rectas que se juntan en el pico.", tex: r`f'(1^-) = -1,\ f'(1^+) = 1` },
    ], "Distintas: no hay una única tangente en x = 1.")] },
  ],
  "c1-arcotangente": [
    { at: 1, doubts: [duda("c1-at-origen", "¿De dónde sale la derivada de la arcotangente?", [
      { say: "Llamamos y a la arcotangente y escribimos x = tg y.", tex: r`x = \operatorname{tg} y` },
      { say: "Derivamos la inversa: 1 entre la derivada de la tangente, que es 1 + tg².", tex: r`y' = \frac{1}{1 + \operatorname{tg}^2 y} = \frac{1}{1 + x^2}` },
    ], "Es la regla de la derivada de la función inversa.")] },
    { at: 2, doubts: [duda("c1-at-cadena", "¿Por qué se multiplica por 2?", [
      { say: "Vemos que la arcotangente se aplica a 2x, no a x: es una composición.", tex: r`f = \operatorname{arctg} \circ\, u,\ u = 2x` },
      { say: "Aplicamos la regla de la cadena: derivada de fuera por derivada de dentro.", tex: r`f' = \frac{1}{1 + u^2} \cdot u'` },
    ], "La derivada de 2x es 2.")] },
  ],
  "c1-valor-medio": [
    { at: 1, doubts: [duda("c1-vm-f2", "¿Cómo sale f(2) = 6?", [
      { say: "Sustituimos x = 2.", tex: r`2^3 - 2 = 8 - 2` },
      { say: "Restamos.", tex: r`8 - 2 = 6` },
    ], "Y f(0) = 0.")] },
    { at: 2, doubts: [duda("c1-vm-raiz", "¿Por qué no sirve −2 entre raíz de 3?", [
      { say: "Comprobamos el signo: es negativo.", tex: r`-\frac{2}{\sqrt{3}} \approx -1{,}15` },
      { say: "El teorema da un c dentro del intervalo.", tex: r`c \in (0;\,2)` },
    ], "Solo vale la raíz positiva, que sí está entre 0 y 2.")] },
  ],
  "c1-lhopital": [
    { at: 1, doubts: [duda("c1-lh-dos", "¿Cómo sabemos que hay que aplicarlo otra vez?", [
      { say: "Sustituimos x = 0 en el primer cociente derivado.", tex: r`\frac{1 - \cos 0}{3 \cdot 0^2} = \frac{0}{0}` },
      { say: "Sigue indeterminado, así que derivamos otra vez arriba y abajo.", tex: r`\frac{\operatorname{sen} x}{6x}` },
    ], "También podríamos usar Taylor: x − sen x ≈ x³/6.")] },
    { at: 2, doubts: [duda("c1-lh-seno", "¿Por qué sen x entre x tiende a 1?", [
      { say: "Usamos el infinitésimo equivalente del seno.", tex: r`\operatorname{sen} x \sim x` },
      { say: "Sustituimos en el cociente.", tex: r`\frac{x}{6x} = \frac{1}{6}` },
    ], "Es el límite fundamental del seno.")] },
  ],
  "c1-taylor": [
    { at: 1, doubts: [duda("c1-ta-grado", "¿Por qué basta con grado 2 en cada factor?", [
      { say: "Al multiplicar, los términos de grado mayor que 2 dan potencias de grado mayor que 2.", tex: r`x^3 \cdot 1 = x^3` },
      { say: "Esos términos no entran en el polinomio de grado 2.", tex: r`P_2 = \text{hasta}\ x^2` },
    ], "Multiplicar desarrollos es más rápido que derivar dos veces el producto.")] },
    { at: 2, doubts: [duda("c1-ta-producto", "¿Qué términos de grado 2 salen al multiplicar?", [
      { say: "Multiplicamos los términos cuyos grados suman 2.", tex: r`\frac{x^2}{2} \cdot 1 + x \cdot 0 + 1 \cdot \left(-\frac{x^2}{2}\right)` },
      { say: "Sumamos.", tex: r`\frac{x^2}{2} - \frac{x^2}{2} = 0` },
    ], "El coseno no tiene término en x, por eso el producto x por x no aparece.")] },
  ],
  "c1-resto": [
    { at: 1, doubts: [duda("c1-re-cuarta", "¿Por qué la derivada cuarta del seno es el seno?", [
      { say: "Derivamos cuatro veces.", tex: r`\operatorname{sen} \to \cos \to -\operatorname{sen} \to -\cos \to \operatorname{sen}` },
      { say: "Acotamos: el seno no pasa de 1 en valor absoluto.", tex: r`|\operatorname{sen} c| \le 1` },
    ], "Las derivadas del seno se repiten cada cuatro.")] },
    { at: 2, doubts: [duda("c1-re-potencia", "¿Cómo sale 0,0625?", [
      { say: "Elevamos 0,5 al cuadrado.", tex: r`0{,}5^2 = 0{,}25` },
      { say: "Y otra vez al cuadrado.", tex: r`0{,}25^2 = 0{,}0625` },
    ], "Y 4! = 24.")] },
  ],
  "c1-segunda": [
    { at: 1, doubts: [duda("c1-se-critico", "¿Todo punto crítico es un extremo?", [
      { say: "Probamos con x³ en 0: la derivada se anula.", tex: r`(x^3)' = 3x^2 = 0\ \text{en}\ x = 0` },
      { say: "Pero x³ crece a los dos lados de 0.", tex: r`x^3 < 0 < x^3\ \text{(izquierda y derecha)}` },
    ], "No: hay que estudiar el signo de f′ o la segunda derivada.")] },
    { at: 2, doubts: [duda("c1-se-cero", "¿Y si la segunda derivada fuera 0?", [
      { say: "Miramos x elevado a 4 y x³ en 0: las dos tienen segunda derivada 0.", tex: r`(x^4)'' = 0,\ (x^3)'' = 0\ \text{en}\ x = 0` },
      { say: "Comprobamos que x elevado a 4 tiene un mínimo y x³ no tiene extremo.", tex: r`x^4 \ge 0` },
    ], "Con la segunda derivada igual a 0 el criterio no decide; con −3 sí.")] },
  ],
  "c1-rectangulo": [
    { at: 1, doubts: [duda("c1-rc-lado", "¿Por qué el otro lado es 10 − x?", [
      { say: "Escribimos el perímetro con los dos lados.", tex: r`2x + 2y = 20` },
      { say: "Dividimos entre 2 y despejamos y.", tex: r`y = 10 - x` },
    ], "Así el área depende de una sola variable.")] },
    { at: 2, doubts: [duda("c1-rc-cuadrado", "¿Por qué sale un cuadrado?", [
      { say: "Sustituimos x = 5 en el otro lado.", tex: r`y = 10 - 5 = 5` },
      { say: "Comparamos el área con la de otro rectángulo.", tex: r`5 \cdot 5 = 25 > 4 \cdot 6 = 24` },
    ], "Con perímetro fijo, el cuadrado es el rectángulo de mayor área.")] },
  ],
  "c1-inflexion": [
    { at: 1, doubts: [duda("c1-in-derivadas", "¿Cómo sale la segunda derivada?", [
      { say: "Derivamos una vez.", tex: r`f'(x) = 4x^3 - 12x` },
      { say: "Derivamos otra vez.", tex: r`f''(x) = 12x^2 - 12` },
    ], "Igualamos a cero: x² = 1.")] },
    { at: 2, doubts: [duda("c1-in-raiz3", "¿Qué son entonces √3 y −√3?", [
      { say: "Igualamos a cero la primera derivada.", tex: r`4x^3 - 12x = 4x\,(x^2 - 3) = 0` },
      { say: "Salen 0, √3 y −√3: son los puntos críticos, candidatos a extremos.", tex: r`x = 0,\ x = \pm\sqrt{3}` },
    ], "Los extremos salen de la primera derivada; las inflexiones, de la segunda.")] },
  ],
  "c1-oblicua": [
    { at: 1, doubts: [duda("c1-ob-m", "¿Por qué m es el límite de f(x) entre x?", [
      { say: "Si la gráfica se pega a y = mx + n, al dividir entre x nos queda casi m.", tex: r`\frac{f(x)}{x} \approx m + \frac{n}{x}` },
      { say: "Y n entre x tiende a 0.", tex: r`\frac{n}{x} \to 0` },
    ], "Por eso m es ese límite.")] },
    { at: 2, doubts: [duda("c1-ob-resta", "¿Cómo sale 3x arriba?", [
      { say: "Ponemos 2x con denominador x − 1.", tex: r`2x = \frac{2x\,(x - 1)}{x - 1} = \frac{2x^2 - 2x}{x - 1}` },
      { say: "Restamos los numeradores.", tex: r`2x^2 + x - (2x^2 - 2x) = 3x` },
    ], "Y 3x entre x − 1 tiende a 3.")] },
  ],
};

import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Álgebra Lineal: dudas de alumno de cada ejercicio del cuaderno `alg1-ejercicios` (Tema 1, Números
 * reales y complejos; `ejercicios/uni-alg/ComplejosEjercicios.tsx`, con los de examen detrás). Una duda por paso, en
 * orden: la primera va al paso 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Álgebra Lineal";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `alg1-${id}`,
  question,
  steps,
  result: { say: result },
});

const ejercicio = (index: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `alg1-${slug}`,
  setId: "alg1-ejercicios",
  index,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_ALG1: ExerciseDoubts[] = [
  // ── Propios ────────────────────────────────────────────────────────────
  ejercicio(0, "abs-menor", [
    duda("am-quitar", "¿Por qué |A| ≤ 5 se convierte en dos desigualdades?", [
      paso("Leemos |A| como la distancia de A a 0.", r`|A| \le 5`),
      paso("Traducimos: estar a distancia 5 o menos de 0 es estar entre −5 y 5.", r`-5 \le A \le 5`),
    ], "Con «menor que» queda una sola franja; con «mayor que» saldrían dos trozos."),
    duda("am-sumar", "¿Podemos sumar 1 a las tres partes a la vez?", [
      paso("Recordamos que sumar el mismo número a los dos lados no cambia una desigualdad.", r`a \le b \Rightarrow a + 1 \le b + 1`),
      paso("Aplicamos lo mismo a las dos desigualdades de la cadena.", r`-5 + 1 \le 2x \le 5 + 1`),
    ], "Cada parte de la cadena se trata igual."),
    duda("am-dividir", "¿Cuándo cambian las desigualdades al dividir?", [
      paso("Notamos que solo se dan la vuelta al dividir entre un negativo.", r`-x \le 3 \Rightarrow x \ge -3`),
      paso("Aquí dividimos entre 2, que es positivo.", r`-4/2 \le x \le 6/2`),
    ], "Se mantienen y el intervalo es cerrado, [−2; 3]."),
  ]),
  ejercicio(1, "equidistante", [
    duda("eq-casos", "¿Por qué |A| = |B| da solo dos casos?", [
      paso("Notamos que dos números con el mismo valor absoluto son iguales u opuestos.", r`|A| = |B| \iff A = B\ \text{o}\ A = -B`),
      paso("Probamos el primero: la x se va y queda algo falso.", r`-2 = 4`),
    ], "Ese caso no da solución; queda el de los opuestos."),
    duda("eq-punto-medio", "¿Por qué la solución es el punto medio?", [
      paso("Leemos la ecuación como distancias: x está igual de lejos de 2 que de −4.", r`|x - 2| = |x - (-4)|`),
      paso("Calculamos el punto medio de 2 y −4.", r`\frac{2 + (-4)}{2} = -1`),
    ], "El único punto a la misma distancia de dos números es su punto medio."),
  ]),
  ejercicio(2, "producto-cociente", [
    duda("pc-i2", "¿De dónde sale el 5 de la parte real?", [
      paso("Miramos el último término: 3i por −i.", r`3i \cdot (-i) = -3i^2`),
      paso("Sustituimos i² = −1 y lo sumamos al 2.", r`-3i^2 = 3,\quad 2 + 3 = 5`),
    ], "El producto de las dos partes imaginarias pasa a la parte real con el signo cambiado."),
    duda("pc-conj", "¿Por qué multiplicamos por 1 + i?", [
      paso("Buscamos que el denominador sea real.", r`(1 - i)(1 + i) = 1 - i^2`),
      paso("Calculamos: queda 1 + 1 = 2.", r`1 - i^2 = 2`),
    ], "Con un denominador real ya podemos repartir el cociente en parte real e imaginaria."),
    duda("pc-agrupar", "¿Cómo queda −1 + 5i?", [
      paso("Sumamos los términos sin i: 2 y 3i² = −3.", r`2 - 3 = -1`),
      paso("Sumamos los términos con i.", r`2i + 3i = 5i`),
    ], "Después dividimos las dos partes entre 2."),
  ]),
  ejercicio(3, "potencia-i", [
    duda("pi-ciclo", "¿Por qué dividimos el exponente entre 4?", [
      paso("Calculamos las primeras potencias de i.", r`i,\ -1,\ -i,\ 1`),
      paso("Vemos que se repiten cada cuatro, porque i⁴ = 1.", r`i^{n + 4} = i^n`),
    ], "Solo importa el resto de dividir el exponente entre 4."),
    duda("pi-tres", "¿Cuánto vale i³?", [
      paso("Lo escribimos como i² por i.", r`i^3 = i^2 \cdot i`),
      paso("Sustituimos i² = −1.", r`(-1) \cdot i = -i`),
    ], "i³ = −i, y por tanto i²⁰²⁷ = −i."),
  ]),
  ejercicio(4, "exponencial-segundo", [
    duda("es-modulo", "¿Por qué el módulo es √(1 + 3)?", [
      paso("Tomamos la parte real y la imaginaria como catetos.", r`a = -1,\ b = \sqrt{3}`),
      paso("Elevamos al cuadrado: el signo de −1 desaparece.", r`(-1)^2 + (\sqrt{3})^2 = 4`),
    ], "La raíz de 4 es 2."),
    duda("es-arctg", "¿Por qué no vale −π/3 como argumento?", [
      paso("Situamos z: parte real negativa e imaginaria positiva.", r`-1 + \sqrt{3}\,i`),
      paso("Comprobamos que −π/3 apunta al cuarto cuadrante, el del opuesto.", r`-\tfrac{\pi}{3} \to 1 - \sqrt{3}\,i`),
    ], "La arcotangente no distingue z de −z: hay que mirar el cuadrante."),
    duda("es-sumar-pi", "¿Por qué sumamos π y no 2π?", [
      paso("Recordamos que z y −z son opuestos: sus ángulos se diferencian en π.", r`\arg(-z) = \arg z \pm \pi`),
      paso("Sumamos π para pasar del cuarto cuadrante al segundo.", r`-\tfrac{\pi}{3} + \pi = \tfrac{2\pi}{3}`),
    ], "Sumar 2π daría el mismo punto del cuarto cuadrante."),
  ]),
  ejercicio(5, "moivre", [
    duda("mv-exp", "¿Por qué el ángulo de 1 + i es π/4?", [
      paso("Notamos que la parte real y la imaginaria son iguales.", r`a = b = 1`),
      paso("Concluimos que está en la bisectriz del primer cuadrante.", r`\operatorname{arctg} 1 = \tfrac{\pi}{4}`),
    ], "Y su módulo es √2."),
    duda("mv-modulo", "¿Cuánto es (√2)¹⁰?", [
      paso("Escribimos √2 como potencia de 2.", r`(\sqrt{2})^{10} = (2^{1/2})^{10}`),
      paso("Multiplicamos los exponentes.", r`2^{5} = 32`),
    ], "Por eso el módulo de la potencia es 32."),
    duda("mv-vuelta", "¿Por qué quitamos 2π al ángulo?", [
      paso("Notamos que 5π/2 se pasa de π.", r`\tfrac{5\pi}{2} > \pi`),
      paso("Restamos una vuelta: el punto es el mismo.", r`\tfrac{5\pi}{2} - 2\pi = \tfrac{\pi}{2}`),
    ], "32 con ángulo π/2 es 32i."),
  ]),
  ejercicio(6, "cubicas-27i", [
    duda("c27-exp", "¿Por qué el ángulo de −27i es −π/2?", [
      paso("Situamos −27i: está en el eje imaginario, por debajo del origen.", r`(0;\ -27)`),
      paso("Medimos el ángulo hacia abajo, en sentido horario.", r`\theta = -\tfrac{\pi}{2}`),
    ], "Su módulo es 27."),
    duda("c27-reparto", "¿Por qué sumamos 2kπ antes de dividir entre 3?", [
      paso("Notamos que el ángulo de −27i admite vueltas enteras.", r`-\tfrac{\pi}{2} + 2k\pi`),
      paso("Dividimos entre 3: cada vuelta da un ángulo distinto.", r`\tfrac{2k\pi}{3}`),
    ], "Así salen las tres raíces."),
    duda("c27-ultima", "¿De dónde sale 7π/6?", [
      paso("Sustituimos k = 2.", r`\frac{-\pi/2 + 4\pi}{3} = \frac{7\pi/2}{3}`),
      paso("Simplificamos y restamos 2π para dejarlo en (−π; π].", r`\tfrac{7\pi}{6} - 2\pi = -\tfrac{5\pi}{6}`),
    ], "Las tres raíces forman un triángulo equilátero de radio 3."),
  ]),
  ejercicio(7, "cociente-real", [
    duda("cr-conj", "¿Por qué multiplicamos por 1 − i?", [
      paso("Buscamos un denominador real.", r`(1 + i)(1 - i) = 2`),
      paso("Multiplicamos también el numerador para no cambiar el cociente.", r`\frac{(a + i)(1 - i)}{2}`),
    ], "Ahora se ve qué parte es real y cuál imaginaria."),
    duda("cr-agrupar", "¿Cómo se separan las dos partes?", [
      paso("Juntamos los términos sin i: a y −i² = 1.", r`a + 1`),
      paso("Juntamos los que llevan i.", r`-a\,i + i = (1 - a)\,i`),
    ], "La parte imaginaria es (1 − a)/2."),
    duda("cr-anular", "¿Por qué real significa parte imaginaria cero?", [
      paso("Recordamos que los reales están en el eje horizontal.", r`\text{Im}\,w = 0`),
      paso("Igualamos y despejamos a.", r`1 - a = 0 \Rightarrow a = 1`),
    ], "Con a = 1 el cociente vale 1."),
  ]),
  ejercicio(8, "polinomio-1-2i", [
    duda("p12-conj", "¿Por qué 1 − 2i también es raíz?", [
      paso("Recordamos que los coeficientes son reales.", r`p(\overline{z}) = \overline{p(z)}`),
      paso("Conjugamos p(1 + 2i) = 0.", r`p(1 - 2i) = \overline{0} = 0`),
    ], "Las raíces no reales van en parejas conjugadas."),
    duda("p12-factor", "¿Cómo sale x² − 2x + 5?", [
      paso("Escribimos el producto como suma por diferencia.", r`\bigl((x - 1) - 2i\bigr)\bigl((x - 1) + 2i\bigr)`),
      paso("Usamos que (2i)² = −4.", r`(x - 1)^2 + 4`),
    ], "Al desarrollar queda x² − 2x + 5."),
    duda("p12-desarrollar", "¿Cómo se desarrolla el producto final?", [
      paso("Multiplicamos x por el trinomio.", r`x^3 - 2x^2 + 5x`),
      paso("Restamos el trinomio y juntamos términos.", r`-x^2 + 2x - 5`),
    ], "Queda x³ − 3x² + 7x − 5."),
  ]),
  ejercicio(9, "factor-comun", [
    duda("fc-agrupar", "¿Cómo vemos que hay que agrupar de dos en dos?", [
      paso("Miramos los dos primeros términos: tienen x² en común.", r`x^3 + x^2 = x^2(x + 1)`),
      paso("Miramos los dos últimos: tienen 4 en común.", r`4x + 4 = 4(x + 1)`),
    ], "Los dos grupos comparten x + 1."),
    duda("fc-complejas", "¿Por qué x² + 4 no se parte en los reales?", [
      paso("Buscamos sus raíces.", r`x^2 = -4`),
      paso("Notamos que ningún real al cuadrado es negativo; en los complejos sí.", r`x = \pm 2i`),
    ], "En los reales se queda como factor de grado 2."),
  ]),

  // ── Examen y hoja ──────────────────────────────────────────────────────
  ejercicio(10, "dos-abs", [
    duda("da-tramo1", "¿Por qué cambiamos los dos signos si x < −1?", [
      paso("Comprobamos el signo de cada expresión con x = −2.", r`x + 1 = -1,\quad x - 4 = -6`),
      paso("Si lo de dentro es negativo, quitamos las barras cambiando el signo.", r`|A| = -A`),
    ], "En ese tramo queda 3 − 2x."),
    duda("da-centro", "¿Por qué en el centro no hay solución?", [
      paso("Sumamos las dos expresiones del tramo: la x se va.", r`(x + 1) + (4 - x) = 5`),
      paso("Comparamos con 7.", r`5 > 7\ \text{es falso}`),
    ], "Entre −1 y 4 la suma de distancias es siempre 5."),
    duda("da-tramo3", "¿Hay que comprobar que x > 5 está en el tramo?", [
      paso("Recordamos que el tramo es x > 4.", r`x > 4`),
      paso("Intersecamos con la solución.", r`x > 5`),
    ], "Todo x > 5 cumple x > 4, así que vale entero."),
  ]),
  ejercicio(11, "x2-abs", [
    duda("xa-cero", "¿Por qué descartamos x = 0?", [
      paso("Recordamos que estamos en el tramo x ≥ 1.", r`x \ge 1`),
      paso("Comprobamos 0: no está en el tramo.", r`0 < 1`),
    ], "Del primer tramo solo sirve x = 1."),
    duda("xa-signo", "¿Por qué |x − 1| = 1 − x si x < 1?", [
      paso("Notamos que x − 1 es negativo en ese tramo.", r`x < 1 \Rightarrow x - 1 < 0`),
      paso("Cambiamos el signo para quitar las barras.", r`-(x - 1) = 1 - x`),
    ], "Al sustituir sale x² + x − 1 = 1."),
    duda("xa-descartar", "¿Por qué no vale x = 1 en el segundo tramo?", [
      paso("Recordamos que este tramo pide x < 1.", r`x < 1`),
      paso("Comprobamos cada raíz: 1 no lo cumple y −2 sí.", r`-2 < 1`),
    ], "x = 1 ya salió del primer tramo; no se cuenta dos veces."),
  ]),
  ejercicio(12, "igualar", [
    duda("ig-producto", "¿De dónde sale el −15i²?", [
      paso("Multiplicamos 3i por −5i.", r`3i \cdot (-5i) = -15i^2`),
      paso("Sustituimos i² = −1.", r`-15i^2 = 15`),
    ], "Ese 15 se suma a la parte real."),
    duda("ig-separar", "¿Cómo se separa la parte imaginaria?", [
      paso("Juntamos los términos con i.", r`-20i + 3x\,i`),
      paso("Sacamos i factor común.", r`(3x - 20)\,i`),
    ], "La parte imaginaria es 3x − 20."),
    duda("ig-sistema", "¿Por qué salen dos ecuaciones?", [
      paso("Recordamos que dos complejos son iguales si coinciden sus coordenadas.", r`a + bi = c + di \iff a = c,\ b = d`),
      paso("Igualamos y resolvemos.", r`4x = 28 \Rightarrow x = 7,\quad y = 21 - 20`),
    ], "Una igualdad de complejos son dos igualdades de reales."),
  ]),
  ejercicio(13, "factor-desconocido", [
    duda("fd-despejar", "¿Cómo despejamos w?", [
      paso("Dividimos los dos lados entre z₁.", r`w = \frac{32 - i}{z_1}`),
      paso("Multiplicamos por el conjugado de 2 − i para dividir.", r`\overline{2 - i} = 2 + i`),
    ], "Así el denominador queda real."),
    duda("fd-denominador", "¿Por qué abajo queda 5?", [
      paso("Usamos que un complejo por su conjugado es su módulo al cuadrado.", r`(2 - i)(2 + i) = 2^2 + 1^2`),
      paso("Calculamos.", r`4 + 1 = 5`),
    ], "Dividimos 65 + 30i entre 5."),
  ]),
  ejercicio(14, "cociente-exp", [
    duda("ce-euler", "¿Por qué e^(πi/2) es i?", [
      paso("Aplicamos la fórmula de Euler.", r`e^{i\theta} = \cos\theta + i\,\operatorname{sen}\theta`),
      paso("Sustituimos θ = π/2.", r`\cos\tfrac{\pi}{2} = 0,\ \operatorname{sen}\tfrac{\pi}{2} = 1`),
    ], "Queda 0 + 1·i = i."),
    duda("ce-numerador", "¿Cómo queda (1 − i)²?", [
      paso("Desarrollamos el cuadrado.", r`1 - 2i + i^2`),
      paso("Sustituimos i² = −1.", r`1 - 2i - 1 = -2i`),
    ], "Dividido entre 2 da −i."),
  ]),
  ejercicio(15, "z4w2", [
    duda("zw-cuarto", "¿Por qué w está en el cuarto cuadrante?", [
      paso("Miramos los signos de w = 1 − √3 i.", r`\text{Re} > 0,\ \text{Im} < 0`),
      paso("Calculamos el ángulo: la arcotangente ya cae ahí.", r`\operatorname{arctg}(-\sqrt{3}) = -\tfrac{\pi}{3}`),
    ], "No hace falta corregir el ángulo."),
    duda("zw-moivre", "¿Por qué z⁴ = 4e^(iπ)?", [
      paso("Elevamos el módulo a la cuarta.", r`(\sqrt{2})^4 = 4`),
      paso("Multiplicamos el ángulo por 4.", r`4 \cdot \tfrac{\pi}{4} = \pi`),
    ], "z⁴ = −4."),
    duda("zw-suma", "¿Por qué se suman los ángulos?", [
      paso("Multiplicamos dos exponenciales de la misma base.", r`e^{i\alpha} e^{i\theta} = e^{i(\alpha + \theta)}`),
      paso("Sumamos π y −2π/3.", r`\pi - \tfrac{2\pi}{3} = \tfrac{\pi}{3}`),
    ], "Los módulos se multiplican: 4·4 = 16."),
    duda("zw-binomica", "¿Cómo volvemos a binómica?", [
      paso("Calculamos el coseno y el seno de π/3.", r`\cos\tfrac{\pi}{3} = \tfrac{1}{2},\ \operatorname{sen}\tfrac{\pi}{3} = \tfrac{\sqrt{3}}{2}`),
      paso("Multiplicamos por el módulo 16.", r`16 \cdot \tfrac{1}{2} = 8`),
    ], "Queda 8 + 8√3 i."),
  ]),
  ejercicio(16, "girar", [
    duda("gi-modulo1", "¿Por qué girar es multiplicar por e^(iπ/4)?", [
      paso("Recordamos que al multiplicar se suman los ángulos.", r`\arg(zw) = \arg z + \arg w`),
      paso("Elegimos w de módulo 1 para no estirar.", r`|e^{i\pi/4}| = 1`),
    ], "Así solo se suma π/4 al ángulo."),
    duda("gi-producto", "¿Cómo sale 3 + 3i + i − 1?", [
      paso("Multiplicamos (3 + i)(1 + i) término a término.", r`3 + 3i + i + i^2`),
      paso("Sustituimos i² = −1.", r`i^2 = -1`),
    ], "Queda 2 + 4i."),
    duda("gi-final", "¿Cómo queda √2 + 2√2 i?", [
      paso("Multiplicamos √2/2 por cada parte.", r`\tfrac{\sqrt{2}}{2} \cdot 2 = \sqrt{2}`),
      paso("Hacemos lo mismo con la parte imaginaria.", r`\tfrac{\sqrt{2}}{2} \cdot 4 = 2\sqrt{2}`),
    ], "El módulo sigue siendo √10, el de 3 + i."),
  ]),
  ejercicio(17, "exp-parte-real", [
    duda("epr-pi", "¿Por qué e^(iπ) = −1?", [
      paso("Aplicamos Euler con θ = π.", r`\cos\pi + i\,\operatorname{sen}\pi`),
      paso("Sustituimos los valores.", r`-1 + 0\,i`),
    ], "Es el punto de ángulo π en la circunferencia unidad."),
    duda("epr-separar", "¿Por qué e^(2 + iπ) = e² e^(iπ)?", [
      paso("Usamos la regla de las potencias de igual base.", r`e^{a + b} = e^{a}\,e^{b}`),
      paso("Restamos los ángulos al dividir.", r`\pi - \left(-\tfrac{\pi}{2}\right) = \tfrac{3\pi}{2}`),
    ], "e² hace de módulo y 3π/2 de ángulo."),
    duda("epr-tres-medios", "¿Por qué e^(3πi/2) = −i?", [
      paso("Situamos 3π/2: tres cuartos de vuelta, hacia abajo.", r`\cos\tfrac{3\pi}{2} = 0`),
      paso("Calculamos el seno.", r`\operatorname{sen}\tfrac{3\pi}{2} = -1`),
    ], "Queda −1 − e² i."),
  ]),
  ejercicio(18, "cociente-conjugado", [
    duda("cc-conj", "¿Por qué el conjugado de z₁ coincide con z₂?", [
      paso("Escribimos z₁ en exponencial.", r`z_1 = 2\,e^{i\pi/6}`),
      paso("Conjugamos: cambiamos el signo del ángulo.", r`\overline{z_1} = 2\,e^{-i\pi/6}`),
    ], "Es justo el z₂ del enunciado."),
    duda("cc-numerador", "¿Por qué el numerador es 4e^(−iπ/6)?", [
      paso("Sumamos dos complejos iguales.", r`z_2 + z_2 = 2\,z_2`),
      paso("Multiplicamos el módulo por 2.", r`2 \cdot 2 = 4`),
    ], "Sumar solo es cómodo en binómica, salvo que sean iguales."),
    duda("cc-denominador", "¿Cómo sale 8e^(iπ/6)?", [
      paso("Elevamos z₁ al cuadrado con De Moivre.", r`z_1^2 = 4\,e^{i\pi/3}`),
      paso("Multiplicamos por z₂: sumamos ángulos.", r`\tfrac{\pi}{3} - \tfrac{\pi}{6} = \tfrac{\pi}{6}`),
    ], "Los módulos dan 4·2 = 8."),
    duda("cc-binomica", "¿Cómo pasamos ½e^(−iπ/3) a binómica?", [
      paso("Calculamos el coseno y el seno de −π/3.", r`\cos\left(-\tfrac{\pi}{3}\right) = \tfrac{1}{2},\ \operatorname{sen}\left(-\tfrac{\pi}{3}\right) = -\tfrac{\sqrt{3}}{2}`),
      paso("Multiplicamos por ½.", r`\tfrac{1}{4} - \tfrac{\sqrt{3}}{4}\,i`),
    ], "w está en el cuarto cuadrante."),
  ]),
  ejercicio(19, "cuartas-16", [
    duda("c16-exp", "¿Cuál es el ángulo de 16?", [
      paso("Situamos 16: en el semieje real positivo.", r`(16;\ 0)`),
      paso("Leemos su ángulo, 0, y su módulo, 16.", r`16 = 16\,e^{i \cdot 0}`),
    ], "Ya podemos usar la fórmula de las raíces."),
    duda("c16-raices", "¿Por qué los ángulos van de π/2 en π/2?", [
      paso("Dividimos la vuelta entre 4 raíces.", r`\tfrac{2\pi}{4} = \tfrac{\pi}{2}`),
      paso("Empezamos en 0 y vamos sumando.", r`0,\ \tfrac{\pi}{2},\ \pi,\ \tfrac{3\pi}{2}`),
    ], "Son los vértices de un cuadrado: 2, 2i, −2 y −2i."),
  ]),
  ejercicio(20, "conjugado-cuadrado", [
    duda("cq-modulos", "¿Por qué tomamos módulos?", [
      paso("Notamos que el conjugado tiene el mismo módulo que z.", r`|\overline{z}| = |z|`),
      paso("Usamos que el módulo de un cuadrado es el cuadrado del módulo.", r`|z^2| = |z|^2`),
    ], "Sale una ecuación real para |z|."),
    duda("cq-resolver", "¿Cómo se resuelve |z| = |z|²?", [
      paso("Pasamos todo a un lado y sacamos factor común.", r`|z|\,(|z| - 1) = 0`),
      paso("Anulamos cada factor.", r`|z| = 0\ \text{o}\ |z| = 1`),
    ], "Con |z| = 0, z = 0, que cumple la ecuación."),
    duda("cq-inverso", "¿Por qué el conjugado es el inverso si |z| = 1?", [
      paso("Usamos que z por su conjugado es |z|².", r`z\,\overline{z} = |z|^2 = 1`),
      paso("Despejamos el conjugado.", r`\overline{z} = \tfrac{1}{z}`),
    ], "La ecuación 1/z = z² pasa a z³ = 1."),
    duda("cq-cubicas", "¿Cómo salen las raíces cúbicas de 1?", [
      paso("Repartimos la vuelta en tres.", r`0,\ \tfrac{2\pi}{3},\ -\tfrac{2\pi}{3}`),
      paso("Pasamos a binómica la de 2π/3.", r`-\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}\,i`),
    ], "La tercera es su conjugada."),
  ]),
  ejercicio(21, "imaginario-puro", [
    duda("ip-conj", "¿Por qué el conjugado de 1 − z es 1 − z̄?", [
      paso("Conjugamos cada sumando.", r`\overline{1 - z} = \overline{1} - \overline{z}`),
      paso("Usamos que 1 es real.", r`\overline{1} = 1`),
    ], "Al multiplicar por él, el denominador queda |1 − z|²."),
    duda("ip-desarrollo", "¿Cómo sale 1 − |z|² + (z − z̄)?", [
      paso("Multiplicamos término a término.", r`1 - \overline{z} + z - z\,\overline{z}`),
      paso("Sustituimos z·z̄ = |z|² y reordenamos.", r`z\,\overline{z} = |z|^2`),
    ], "Hay un trozo real y otro imaginario puro."),
    duda("ip-resta", "¿Por qué z − z̄ es imaginario puro?", [
      paso("Escribimos z = x + yi y su conjugado.", r`(x + yi) - (x - yi)`),
      paso("Restamos: la parte real se va.", r`2yi`),
    ], "Por eso no aporta nada a la parte real."),
    duda("ip-conclusion", "¿Por qué basta anular la parte real?", [
      paso("Recordamos que imaginario puro es parte real cero.", r`\text{Re}\,w = 0`),
      paso("Anulamos el numerador: el denominador es positivo.", r`1 - |z|^2 = 0`),
    ], "Equivale a |z| = 1, la circunferencia unidad sin el 1."),
  ]),
  ejercicio(22, "conjugado-real", [
    duda("cjr-denominador", "¿Por qué el denominador es 4x² + (2y + 1)²?", [
      paso("Escribimos 2z + i separando partes.", r`2x + (2y + 1)\,i`),
      paso("Multiplicamos por su conjugado: sale el módulo al cuadrado.", r`(2x)^2 + (2y + 1)^2`),
    ], "Es real y positivo, así que no afecta a la condición."),
    duda("cjr-imaginaria", "¿Cómo sale la parte imaginaria del numerador?", [
      paso("Multiplicamos x por −(2y + 1)i.", r`-x(2y + 1)\,i`),
      paso("Multiplicamos −yi por 2x y sumamos.", r`-2xy\,i`),
    ], "Juntas dan −x(4y + 1)."),
    duda("cjr-anular", "¿Por qué salen dos posibilidades?", [
      paso("Notamos que un producto es 0 si lo es algún factor.", r`x(4y + 1) = 0`),
      paso("Anulamos cada factor.", r`x = 0\ \text{o}\ y = -\tfrac{1}{4}`),
    ], "El conjunto es la unión de dos rectas."),
    duda("cjr-punto", "¿Por qué quitamos −i/2?", [
      paso("Buscamos dónde se anula el denominador.", r`2z + i = 0`),
      paso("Despejamos: está en el eje imaginario.", r`z = -\tfrac{i}{2}`),
    ], "Ahí w no existe, aunque cumpla x = 0."),
  ]),
  ejercicio(23, "raices-menos3", [
    duda("rm-conj", "¿Por qué tenemos que añadir 2 − i?", [
      paso("Recordamos que los coeficientes tienen que ser reales.", r`\overline{p(z)} = p(\overline{z})`),
      paso("Conjugamos la raíz 2 + i.", r`\overline{2 + i} = 2 - i`),
    ], "Con grado 3 ya tenemos las tres raíces."),
    duda("rm-factor", "¿Por qué (x − 2)² + 1?", [
      paso("Agrupamos x − 2 en los dos factores.", r`\bigl((x - 2) - i\bigr)\bigl((x - 2) + i\bigr)`),
      paso("Aplicamos suma por diferencia con i² = −1.", r`(x - 2)^2 - i^2`),
    ], "Al desarrollar queda x² − 4x + 5."),
    duda("rm-desarrollo", "¿Cómo se desarrolla (x + 3)(x² − 4x + 5)?", [
      paso("Multiplicamos x por el trinomio.", r`x^3 - 4x^2 + 5x`),
      paso("Multiplicamos 3 por el trinomio y sumamos.", r`3x^2 - 12x + 15`),
    ], "Queda x³ − x² − 7x + 15."),
  ]),
  ejercicio(24, "factorizar-cuadrado", [
    duda("fq-cuadrado", "¿Cómo reconocemos el cuadrado?", [
      paso("Llamamos t = x² y miramos el trinomio.", r`t^2 + 2t + 1`),
      paso("Recordamos el cuadrado de una suma.", r`(t + 1)^2 = t^2 + 2t + 1`),
    ], "Deshaciendo el cambio, (x² + 1)²."),
    duda("fq-complejas", "¿Cuáles son las raíces de x² + 1?", [
      paso("Despejamos x².", r`x^2 = -1`),
      paso("Recordamos que i² = −1, y también (−i)².", r`x = \pm i`),
    ], "En los reales no tiene raíces."),
    duda("fq-dobles", "¿Por qué i es raíz doble?", [
      paso("Elevamos al cuadrado el producto.", r`\bigl((x - i)(x + i)\bigr)^2`),
      paso("Repartimos el cuadrado en cada factor.", r`(x - i)^2 (x + i)^2`),
    ], "Cada raíz aparece dos veces: el grado 4 se cumple."),
  ]),
];

import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de alumno de cada ejercicio del cuaderno `cal1-ejercicios` (Tema 1, Funciones de
 * una variable; `ejercicios/uni-calc/FuncionesEjercicios.tsx`). Una entrada por ejercicio, con `index` desde 0 y el
 * paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt => ({
  id: `cal1-${id}`,
  question,
  steps,
  result: { say: result, ...(resultTex ? { tex: resultTex } : {}) },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `cal1-${slug}`,
  setId: "cal1-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_CAL1: ExerciseDoubts[] = [
  // ── Números, funciones e inversas ──────────────────────────────────────
  ejercicio(0, "impares", [
    [1, duda("impares-base", "¿Por qué basta con n = 1?", [
      paso("Recordamos que la inducción tiene dos partes: el primer caso y el paso de n a n + 1.", r`P(1),\ P(n) \Rightarrow P(n + 1)`),
      paso("Comprobamos el primero: es el que arranca la cadena.", r`1 = 1^2`),
    ], "Con el caso base y el paso, la fórmula vale para 1, 2, 3… sin fin.")],
    [2, duda("impares-hipotesis", "¿No estamos suponiendo lo que queremos demostrar?", [
      paso("Suponemos la fórmula solo para un n concreto.", r`P(n)`),
      paso("Con eso probamos el caso siguiente, que es distinto.", r`P(n) \Rightarrow P(n + 1)`),
    ], "No se supone para todos: se demuestra que cada caso arrastra al siguiente.")],
    [3, duda("impares-siguiente", "¿Por qué el siguiente impar es 2n + 1?", [
      paso("Escribimos el término general con n + 1 en lugar de n.", r`2(n + 1) - 1`),
      paso("Operamos.", r`2n + 2 - 1 = 2n + 1`),
    ], "El impar que sigue a 2n − 1 es 2n + 1.")],
    [4, duda("impares-cuadrado", "¿Cómo vemos que es (n + 1)²?", [
      paso("Desarrollamos el cuadrado de una suma.", r`(n + 1)^2 = n^2 + 2n + 1`),
      paso("Comparamos con lo que teníamos: coincide término a término.", r`n^2 + 2n + 1`),
    ], "Es justo la fórmula para n + 1.")],
  ]),
  ejercicio(1, "dominio", [
    [1, duda("dominio-raiz", "¿Por qué mayor o igual y no mayor?", [
      paso("Miramos la raíz de 0: existe y vale 0.", r`\sqrt{0} = 0`),
      paso("Solo excluimos los radicandos negativos.", r`x + 2 \ge 0`),
    ], "El −2 entra en el dominio, por eso el corchete.")],
    [2, duda("dominio-denominador", "¿Cómo salen 1 y −1?", [
      paso("Igualamos el denominador a cero.", r`x^2 - 1 = 0`),
      paso("Despejamos y sacamos la raíz con los dos signos.", r`x^2 = 1 \Rightarrow x = \pm 1`),
    ], "Los dos anulan el denominador.")],
    [3, duda("dominio-union", "¿Por qué se quita también −1, si está a la derecha de −2?", [
      paso("Vemos que −1 cumple la condición de la raíz.", r`-1 \ge -2`),
      paso("Pero anula el denominador, así que lo quitamos igual.", r`(-1)^2 - 1 = 0`),
    ], "Hay que cumplir las dos condiciones a la vez.")],
  ]),
  ejercicio(2, "inversa-racional", [
    [1, duda("racional-y", "¿Para qué llamamos y a f(x)?", [
      paso("Escribimos la relación entre la variable y el valor.", r`y = f(x)`),
      paso("Buscamos despejar x en función de y: eso es la inversa.", r`x = f^{-1}(y)`),
    ], "La inversa deshace lo que hace f.")],
    [2, duda("racional-agrupar", "¿Cómo se agrupan los términos con x?", [
      paso("Multiplicamos: queda xy − 3y = 2x + 1.", r`xy - 3y = 2x + 1`),
      paso("Pasamos los términos con x a la izquierda y los demás a la derecha.", r`xy - 2x = 3y + 1`),
    ], "Y sacamos x factor común.")],
    [3, duda("racional-inyectiva", "¿Por qué esto prueba que es inyectiva?", [
      paso("Vemos que para cada y sale una sola x.", r`x = \frac{3y + 1}{y - 2}`),
      paso("Si dos x dieran el mismo y, al despejar comprobamos que son iguales.", r`f(a) = f(b) \Rightarrow a = b`),
    ], "Un solo origen para cada valor: inyectiva.")],
    [3, duda("racional-y2", "¿Qué pasa con y = 2?", [
      paso("Sustituimos y = 2 en la ecuación agrupada.", r`x \cdot 0 = 7`),
      paso("Comprobamos que no hay ningún x que la cumpla.", r`0 \ne 7`),
    ], "El 2 no es imagen de f: es la asíntota horizontal.")],
    [4, duda("racional-dominio", "¿Por qué el dominio de la inversa es la imagen de f?", [
      paso("Pensamos qué recibe la inversa: los valores que da f.", r`f^{-1}: \operatorname{Im} f \to \operatorname{Dom} f`),
      paso("Como f da todos los reales salvo 2, tomamos ese conjunto como dominio de la inversa.", r`\mathbb{R} \setminus \{2\}`),
    ], "Dominio e imagen se intercambian.")],
  ]),
  ejercicio(3, "inversa-senh", [
    [1, duda("senh-exp", "¿Por qué exponenciales?", [
      paso("Recordamos que la exponencial deshace el logaritmo.", r`e^{\ln A} = A`),
      paso("La aplicamos a los dos lados de y = ln(…).", r`e^{y} = x + \sqrt{x^2 + 1}`),
    ], "Así desaparece el logaritmo.")],
    [2, duda("senh-aislar", "¿Por qué dejar sola la raíz?", [
      paso("Queremos quitar la raíz elevando al cuadrado.", r`(\sqrt{A})^2 = A`),
      paso("Si no está sola, al elevar nos aparecen dobles productos con la raíz.", r`(x + \sqrt{A})^2 = x^2 + 2x\sqrt{A} + A`),
    ], "Aislada, la raíz se va limpia.")],
    [3, duda("senh-cuadrado", "¿Cómo sale el miembro de la izquierda?", [
      paso("Usamos el cuadrado de una diferencia.", r`(a - b)^2 = a^2 - 2ab + b^2`),
      paso("Lo aplicamos con a igual a e elevado a y y b igual a x.", r`e^{2y} - 2x\,e^{y} + x^2`),
    ], "La derecha es el radicando, x² + 1.")],
    [4, duda("senh-despeje", "¿Cómo despejamos x?", [
      paso("Tachamos x² en los dos lados y pasamos el término con x.", r`e^{2y} - 1 = 2x\,e^{y}`),
      paso("Dividimos entre 2 por e elevado a y.", r`x = \frac{e^{2y} - 1}{2e^{y}}`),
    ], "Al dividir cada término entre e elevado a y queda la forma del seno hiperbólico.")],
    [5, duda("senh-dominio", "¿Por qué vale para todo x?", [
      paso("Miramos el dominio del seno hiperbólico.", r`\operatorname{senh}: \mathbb{R} \to \mathbb{R}`),
      paso("Comprobamos que es la imagen de la función de partida, que toma todos los reales.", r`\operatorname{Im} f = \mathbb{R}`),
    ], "Por eso esta función se llama argumento del seno hiperbólico.")],
  ]),
  // ── Límites ────────────────────────────────────────────────────────────
  ejercicio(4, "epsilon-delta", [
    [1, duda("ed-distancia", "¿Qué hay que demostrar exactamente?", [
      paso("Escribimos la definición: para cada ε hay que encontrar un δ.", r`0 < |x - 2| < \delta \Rightarrow |f(x) - 5| < \varepsilon`),
      paso("Empezamos por la distancia entre f(x) y 5.", r`|f(x) - 5|`),
    ], "El δ puede depender de ε.")],
    [2, duda("ed-factor", "¿Por qué sacamos el 3?", [
      paso("Buscamos que aparezca |x − 2|, que es lo que controla δ.", r`|x - 2|`),
      paso("Sacamos 3 factor común dentro del valor absoluto.", r`|3(x - 2)| = 3\,|x - 2|`),
    ], "Así relacionamos las dos distancias.")],
    [3, duda("ed-despejar", "¿Podemos dividir la desigualdad entre 3?", [
      paso("Dividimos los dos lados entre un número positivo.", r`3 > 0`),
      paso("Al ser positivo, vemos que el sentido no cambia.", r`|x - 2| < \frac{\varepsilon}{3}`),
    ], "Solo se invierte al dividir entre un negativo.")],
    [4, duda("ed-otro-delta", "¿Valdría un δ más pequeño?", [
      paso("Tomamos cualquier δ menor que ε/3.", r`\delta' < \frac{\varepsilon}{3}`),
      paso("Si |x − 2| < δ′, vemos que también es menor que ε/3.", r`|f(x) - 5| < 3\,\delta' < \varepsilon`),
    ], "Sirve cualquier δ positivo que no pase de ε/3.")],
    [5, duda("ed-cero", "¿Por qué 0 < |x − 2|?", [
      paso("Recordamos que el límite no mira el valor en el punto.", r`x \ne 2`),
      paso("Por eso pedimos que la distancia sea positiva.", r`0 < |x - 2|`),
    ], "Aquí f(2) = 5, pero no hace falta para el límite.")],
  ]),
  ejercicio(5, "equivalentes", [
    [1, duda("eq-indet", "¿Por qué 0/0 no es 0?", [
      paso("Miramos dos ejemplos que dan 0/0.", r`\frac{2x}{x} \to 2,\quad \frac{x^2}{x} \to 0`),
      paso("Vemos que el resultado depende de cómo van a 0 numerador y denominador.", r`\frac{0}{0}`),
    ], "Por eso es una indeterminación: hay que trabajar más.")],
    [2, duda("eq-coseno", "¿De dónde sale 1 − cos u ∼ u²/2?", [
      paso("Escribimos el desarrollo de Taylor del coseno.", r`\cos u = 1 - \frac{u^2}{2} + \cdots`),
      paso("Restamos de 1 y nos quedamos con el término principal.", r`1 - \cos u \sim \frac{u^2}{2}`),
    ], "Vale cuando u tiende a 0, aquí u = 2x.")],
    [2, duda("eq-cuadrado", "¿Por qué (2x)² entre 2 da 2x²?", [
      paso("Elevamos al cuadrado el 2 y la x.", r`(2x)^2 = 4x^2`),
      paso("Dividimos entre 2.", r`\frac{4x^2}{2} = 2x^2`),
    ], "Es fácil olvidar elevar el 2.")],
    [3, duda("eq-seno", "¿Se puede cambiar un factor que está multiplicando?", [
      paso("Vemos que sen 3x multiplica a x en el denominador.", r`x \cdot \operatorname{sen} 3x`),
      paso("Los infinitésimos equivalentes se cambian en productos y cocientes.", r`x \cdot \operatorname{sen} 3x \sim x \cdot 3x`),
    ], "Lo que no se puede es cambiarlos dentro de una suma o resta.")],
    [4, duda("eq-simplificar", "¿Por qué no queda ninguna x?", [
      paso("Multiplicamos abajo: x por 3x.", r`x \cdot 3x = 3x^2`),
      paso("Simplificamos x² arriba y abajo.", r`\frac{2x^2}{3x^2} = \frac{2}{3}`),
    ], "Los dos infinitésimos son del mismo orden.")],
  ]),
  ejercicio(6, "uno-infinito", [
    [1, duda("ui-indet", "¿Por qué 1 elevado a infinito no es 1?", [
      paso("Vemos que la base no es exactamente 1, sino que se acerca.", r`\cos x < 1`),
      paso("Probamos: un número algo menor que 1 elevado a un exponente enorme puede dar cualquier cosa.", r`(1 - a)^{1/a} \to e^{-1}`),
    ], "Compiten la base, que va a 1, y el exponente, que crece.")],
    [2, duda("ui-formula", "¿De dónde sale esa fórmula?", [
      paso("Escribimos la potencia como exponencial de un logaritmo.", r`f^{g} = e^{g \ln f}`),
      paso("Cuando f tiende a 1, usamos el equivalente del logaritmo.", r`\ln f \sim f - 1`),
    ], "Por eso el exponente es g por f − 1.")],
    [3, duda("ui-exponente", "¿Por qué queda ese cociente?", [
      paso("Multiplicamos g por f − 1.", r`\frac{1}{x^2}\,(\cos x - 1)`),
      paso("Lo escribimos como un solo cociente.", r`\frac{\cos x - 1}{x^2}`),
    ], "Ahora es un 0/0 normal.")],
    [4, duda("ui-signo", "¿Por qué sale negativo?", [
      paso("Recordamos el equivalente de 1 − cos x.", r`1 - \cos x \sim \frac{x^2}{2}`),
      paso("Cambiamos el signo porque tenemos cos x − 1.", r`\cos x - 1 \sim -\frac{x^2}{2}`),
    ], "El coseno es menor que 1 cerca de 0.")],
    [5, duda("ui-raiz", "¿Por qué e elevado a −1/2 es 1 entre raíz de e?", [
      paso("Usamos que el exponente negativo da el inverso.", r`e^{-1/2} = \frac{1}{e^{1/2}}`),
      paso("Y escribimos el exponente un medio como una raíz cuadrada.", r`e^{1/2} = \sqrt{e}`),
    ], "Vale aproximadamente 0,61.")],
  ]),
  ejercicio(7, "conjugado", [
    [1, duda("conj-indet", "¿Por qué no da 0?", [
      paso("Vemos que los dos términos crecen sin límite.", r`\sqrt{x^2 + 4x} \to \infty,\quad x \to \infty`),
      paso("Pensamos que la resta de dos cantidades enormes puede dar cualquier cosa.", r`\infty - \infty`),
    ], "Hay que ver cuál crece más deprisa.")],
    [2, duda("conj-por-que", "¿Por qué el conjugado?", [
      paso("Recordamos la suma por diferencia.", r`(a - b)(a + b) = a^2 - b^2`),
      paso("Al elevar la raíz al cuadrado, vemos que desaparece.", r`\left(\sqrt{x^2 + 4x}\right)^2 = x^2 + 4x`),
    ], "Multiplicamos y dividimos por lo mismo, así no cambia el valor.")],
    [3, duda("conj-arriba", "¿Cómo queda solo 4x?", [
      paso("Restamos los cuadrados.", r`(x^2 + 4x) - x^2`),
      paso("Cancelamos los x².", r`4x`),
    ], "Ahora es un cociente infinito entre infinito.")],
    [4, duda("conj-dividir", "¿Cómo entra la x en la raíz?", [
      paso("Escribimos x como raíz de x², válido para x positivo.", r`x = \sqrt{x^2}`),
      paso("Dividimos el radicando entre x².", r`\frac{\sqrt{x^2 + 4x}}{x} = \sqrt{1 + \frac{4}{x}}`),
    ], "Y 4/x tiende a 0.")],
  ]),
  // ── Continuidad y Bolzano ──────────────────────────────────────────────
  ejercicio(8, "continua-k", [
    [1, duda("k-fuera", "¿Por qué fuera de 0 ya es continua?", [
      paso("Vemos que numerador y denominador son continuos.", r`e^{2x} - 1,\ \operatorname{sen} x`),
      paso("Recordamos que un cociente de continuas es continuo donde el denominador no se anula.", r`\operatorname{sen} x \ne 0`),
    ], "En (−π; π) el seno solo se anula en 0.")],
    [2, duda("k-condicion", "¿Qué hace falta para que sea continua en 0?", [
      paso("Escribimos la definición de continuidad en un punto.", r`\lim_{x \to 0} f(x) = f(0)`),
      paso("Calculamos el límite y lo igualamos al valor.", r`f(0) = k`),
    ], "El límite tiene que existir y coincidir con k.")],
    [3, duda("k-exp", "¿De dónde sale e elevado a 2x menos 1 ∼ 2x?", [
      paso("Recordamos el equivalente de la exponencial.", r`e^{u} - 1 \sim u`),
      paso("Lo usamos con u = 2x, que tiende a 0.", r`e^{2x} - 1 \sim 2x`),
    ], "Sale del desarrollo de Taylor: 1 + u + …")],
    [4, duda("k-limite", "¿Y si los laterales fueran distintos?", [
      paso("Miramos el cociente equivalente.", r`\frac{2x}{x} = 2`),
      paso("Comprobamos que da 2 por la izquierda y por la derecha.", r`\lim_{x \to 0^-} = \lim_{x \to 0^+} = 2`),
    ], "Si no coincidieran, no habría límite ni ningún k valdría.")],
    [5, duda("k-otro", "¿Qué pasa con otro valor de k?", [
      paso("Tomamos, por ejemplo, k = 0.", r`f(0) = 0 \ne 2`),
      paso("Vemos que el límite existe pero no coincide con el valor: hay un salto en un punto.", r`\lim_{x \to 0} f(x) \ne f(0)`),
    ], "Es una discontinuidad evitable.")],
  ]),
  ejercicio(9, "bolzano", [
    [1, duda("bol-continua", "¿Por qué hace falta que sea continua?", [
      paso("Recordamos las hipótesis de Bolzano.", r`f\ \text{continua en}\ [a;\,b]`),
      paso("Pensamos que, sin continuidad, f podría saltar de negativo a positivo sin pasar por 0.", r`f(a) < 0 < f(b)`),
    ], "Los polinomios son continuos en todo ℝ.")],
    [2, duda("bol-elegir", "¿Por qué evaluamos en 0 y en 1?", [
      paso("Buscamos dos valores fáciles con signos opuestos.", r`f(0) = -1`),
      paso("Probamos con 1.", r`f(1) = 1 + 1 - 1 = 1`),
    ], "Con distinto signo ya podemos aplicar Bolzano.")],
    [3, duda("bol-producto", "¿Por qué el producto negativo?", [
      paso("Multiplicamos los dos valores.", r`(-1) \cdot 1 = -1`),
      paso("Recordamos que un producto negativo significa signos opuestos.", r`f(0)\,f(1) < 0`),
    ], "Es una forma corta de escribir la hipótesis.")],
    [3, duda("bol-cuantas", "¿Bolzano dice cuántas raíces hay?", [
      paso("Leemos la conclusión del teorema.", r`\exists\, c \in (a;\,b): f(c) = 0`),
      paso("Vemos que asegura al menos una, pero podría haber varias.", r`\text{al menos una}`),
    ], "Para la unicidad hace falta la derivada.")],
    [4, duda("bol-derivada", "¿Por qué la derivada es siempre positiva?", [
      paso("Vemos que x² nunca es negativo.", r`3x^2 \ge 0`),
      paso("Sumamos 1.", r`3x^2 + 1 \ge 1 > 0`),
    ], "Positiva en todo ℝ.")],
    [5, duda("bol-unica", "¿Por qué creciente implica una sola raíz?", [
      paso("Suponemos dos raíces a < b: f valdría lo mismo en las dos.", r`f(a) = f(b) = 0`),
      paso("Pero al ser estrictamente creciente, vemos que eso es imposible.", r`a < b \Rightarrow f(a) < f(b)`),
    ], "También sale de Rolle: entre dos raíces la derivada se anularía.")],
  ]),
  // ── Derivabilidad y teoremas ───────────────────────────────────────────
  ejercicio(10, "x2-sen", [
    [1, duda("xs-acotado", "¿Por qué el seno de 1/x no impide el límite?", [
      paso("Acotamos el seno, que no pasa de 1 en valor absoluto.", r`\left|\operatorname{sen}\tfrac{1}{x}\right| \le 1`),
      paso("Multiplicamos por x², que tiende a 0, y la función queda encajada.", r`-x^2 \le f(x) \le x^2`),
    ], "Por el teorema del encaje, el límite es 0 = f(0).")],
    [2, duda("xs-definicion", "¿Por qué no derivamos directamente con las reglas?", [
      paso("Vemos que la fórmula x² sen(1/x) no está definida en x = 0.", r`\operatorname{sen}\tfrac{1}{0}`),
      paso("En un punto donde cambia la definición, usamos el límite del cociente.", r`f'(0) = \lim_{h \to 0} \frac{f(h) - f(0)}{h}`),
    ], "Las reglas valen donde hay una fórmula alrededor del punto.")],
    [3, duda("xs-cero", "¿Por qué h sen(1/h) tiende a 0?", [
      paso("Acotamos igual que antes.", r`\left|h \operatorname{sen}\tfrac{1}{h}\right| \le |h|`),
      paso("Y comprobamos que |h| tiende a 0.", r`|h| \to 0`),
    ], "Algo que tiende a 0 por algo acotado tiende a 0.")],
    [4, duda("xs-cadena", "¿De dónde sale el menos coseno?", [
      paso("Derivamos sen(1/x) con la regla de la cadena.", r`\cos\tfrac{1}{x} \cdot \left(-\frac{1}{x^2}\right)`),
      paso("Lo multiplicamos por x², que viene del producto.", r`x^2 \cdot \left(-\frac{1}{x^2}\right)\cos\tfrac{1}{x} = -\cos\tfrac{1}{x}`),
    ], "El primer término sale de derivar x²: 2x sen(1/x).")],
    [5, duda("xs-oscila", "¿Por qué el coseno de 1/x no tiene límite?", [
      paso("Tomamos puntos que se acercan a 0 donde vale 1.", r`x = \frac{1}{2k\pi} \Rightarrow \cos\tfrac{1}{x} = 1`),
      paso("Y tomamos otros donde vale −1.", r`x = \frac{1}{(2k + 1)\pi} \Rightarrow \cos\tfrac{1}{x} = -1`),
    ], "Por eso f′ existe en todos los puntos pero salta en 0.")],
  ]),
  ejercicio(11, "lagrange", [
    [1, duda("lag-hipotesis", "¿Qué pide el teorema del valor medio?", [
      paso("Escribimos las dos hipótesis.", r`f\ \text{continua en}\ [0;\,3],\ \text{derivable en}\ (0;\,3)`),
      paso("Buscamos el único punto dudoso: donde cambia la fórmula.", r`x = 1`),
    ], "Por eso estudiamos continuidad y derivabilidad en 1.")],
    [1, duda("lag-continua", "¿Por qué a + b = 1?", [
      paso("Calculamos el valor de la parábola en 1.", r`1^2 = 1`),
      paso("Sustituimos x = 1 en la recta e igualamos.", r`a \cdot 1 + b = 1`),
    ], "Así los dos tramos se juntan.")],
    [2, duda("lag-laterales", "¿Cómo se calculan las derivadas laterales?", [
      paso("Derivamos cada fórmula en su tramo.", r`(x^2)' = 2x,\quad (ax + b)' = a`),
      paso("Evaluamos las dos en x = 1.", r`2,\quad a`),
    ], "Valen porque f ya es continua en 1.")],
    [3, duda("lag-igualar", "¿Por qué igualar las derivadas laterales?", [
      paso("Recordamos que es derivable si coinciden.", r`f'(1^-) = f'(1^+)`),
      paso("Igualamos y despejamos.", r`a = 2`),
    ], "Sin pico en x = 1.")],
    [4, duda("lag-f3", "¿Por qué f(3) = 5?", [
      paso("Vemos que 3 está en el tramo de la recta.", r`3 > 1`),
      paso("Sustituimos en 2x − 1.", r`2 \cdot 3 - 1 = 5`),
    ], "Y f(0) = 0 con la parábola.")],
    [5, duda("lag-tramo", "¿Por qué no sirve el tramo de la recta?", [
      paso("Miramos la derivada en (1; 3).", r`f'(x) = 2`),
      paso("Comparamos con la pendiente de la secante.", r`2 \ne \frac{5}{3}`),
    ], "Así que c está en (0; 1), donde la derivada es 2c.")],
  ]),
  ejercicio(12, "lhopital", [
    [1, duda("lh-hipotesis", "¿Cuándo se puede usar L'Hôpital?", [
      paso("Comprobamos que el cociente da 0/0 o infinito entre infinito.", r`\frac{0}{0}`),
      paso("Y comprobamos que numerador y denominador son derivables cerca del punto.", r`e^{x} - 1 - x,\ x^2`),
    ], "Si no es una indeterminación, L'Hôpital da resultados falsos.")],
    [2, duda("lh-cociente", "¿Derivamos el cociente con la regla del cociente?", [
      paso("No: derivamos por separado el numerador.", r`(e^{x} - 1 - x)' = e^{x} - 1`),
      paso("Y derivamos por separado el denominador.", r`(x^2)' = 2x`),
    ], "Es el error más común con L'Hôpital.")],
    [3, duda("lh-otra-vez", "¿Se puede aplicar dos veces?", [
      paso("Comprobamos que el nuevo cociente vuelve a ser 0/0.", r`\frac{e^{0} - 1}{2 \cdot 0} = \frac{0}{0}`),
      paso("Aplicamos de nuevo, derivando arriba y abajo.", r`\frac{e^{x}}{2}`),
    ], "Se repite mientras siga la indeterminación.")],
  ]),
  // ── Taylor ─────────────────────────────────────────────────────────────
  ejercicio(13, "taylor-limite", [
    [1, duda("tl-grado", "¿Por qué hasta grado 3?", [
      paso("Miramos el denominador.", r`x^3`),
      paso("Desarrollamos el numerador hasta el mismo grado.", r`\text{grado} = 3`),
    ], "Los términos de grado mayor, divididos entre x³, tienden a 0.")],
    [2, duda("tl-coseno", "¿Por qué el coseno solo hasta x²?", [
      paso("Multiplicamos el coseno por x, que sube un grado.", r`x \cdot x^2 = x^3`),
      paso("Con el término de x² ya llegamos a grado 3.", r`x \cos x = x - \frac{x^3}{2} + \cdots`),
    ], "El siguiente término daría grado 5.")],
    [3, duda("tl-resta", "¿Cómo sale un tercio?", [
      paso("Restamos los dos coeficientes de x³.", r`-\frac{1}{6} - \left(-\frac{1}{2}\right)`),
      paso("Ponemos denominador común.", r`-\frac{1}{6} + \frac{3}{6} = \frac{2}{6} = \frac{1}{3}`),
    ], "Los términos en x se cancelan: por eso hacía falta grado 3.")],
    [4, duda("tl-equivalentes", "¿Valía cambiar sen x por x?", [
      paso("Probamos: sen x − x cos x se convertiría en x − x.", r`x - x = 0`),
      paso("Vemos que se pierde la información, porque es una resta.", r`\frac{0}{x^3}`),
    ], "En restas hace falta Taylor con suficientes términos.")],
  ]),
  ejercicio(14, "ln12", [
    [1, duda("ln-derivadas", "¿Cómo se deriva 1/(1 + x)?", [
      paso("Escribimos la función como potencia.", r`(1 + x)^{-1}`),
      paso("Bajamos el exponente y restamos 1.", r`-(1 + x)^{-2}`),
    ], "Por eso sale el signo menos.")],
    [2, duda("ln-polinomio", "¿Por qué el segundo término es −x²/2?", [
      paso("Evaluamos la segunda derivada en 0.", r`f''(0) = -1`),
      paso("Dividimos entre 2! y multiplicamos por x².", r`\frac{-1}{2}\,x^2`),
    ], "Es el desarrollo conocido de ln(1 + x).")],
    [3, duda("ln-x", "¿Por qué x = 0,2?", [
      paso("Escribimos 1,2 como 1 + x.", r`1{,}2 = 1 + 0{,}2`),
      paso("Sustituimos en el polinomio.", r`0{,}2 - \frac{0{,}04}{2} = 0{,}18`),
    ], "Cuanto más cerca de 0 está x, mejor es la aproximación.")],
    [4, duda("ln-tercera", "¿Por qué hace falta la tercera derivada?", [
      paso("Escribimos el resto de Lagrange de orden n.", r`R_n(x) = \frac{f^{(n + 1)}(c)}{(n + 1)!}\,x^{n + 1}`),
      paso("Ponemos n = 2 y nos aparece la derivada tercera.", r`R_2(x) = \frac{f'''(c)}{3!}\,x^3`),
    ], "Se evalúa en un punto c desconocido entre 0 y x.")],
    [5, duda("ln-cota", "¿Por qué tomamos c = 0 para acotar?", [
      paso("Miramos el denominador: crece cuando c crece.", r`(1 + c)^3 \ge 1`),
      paso("Vemos que la fracción es mayor cuando c es menor, así que tomamos el peor caso, c = 0.", r`\frac{2}{(1 + c)^3} \le 2`),
    ], "Así obtenemos una cota que vale para cualquier c.")],
    [5, duda("ln-real", "¿El error real es menor?", [
      paso("Calculamos ln 1,2 con calculadora.", r`\ln 1{,}2 \approx 0{,}1823`),
      paso("Restamos la aproximación.", r`0{,}1823 - 0{,}18 = 0{,}0023`),
    ], "Es menor que la cota 0,0027, como debe ser.")],
  ]),
  // ── Optimización y representación ──────────────────────────────────────
  ejercicio(15, "ingreso", [
    [1, duda("ing-precio", "¿Por qué el precio es 80 − x?", [
      paso("Contamos cuántas personas hay por encima de 30.", r`x - 30`),
      paso("Restamos un euro por cada una a los 50 €.", r`50 - (x - 30) = 80 - x`),
    ], "Con 30 personas da 50 €, como dice el enunciado.")],
    [2, duda("ing-funcion", "¿Por qué multiplicamos?", [
      paso("Escribimos el ingreso: lo que paga cada uno por el número de personas.", r`I = p \cdot x`),
      paso("Sustituimos el precio.", r`I(x) = x\,(80 - x)`),
    ], "Al subir x, aumentan las personas pero baja el precio.")],
    [3, duda("ing-derivada", "¿Por qué igualamos a cero?", [
      paso("Recordamos que en un máximo interior la tangente es horizontal.", r`I'(x) = 0`),
      paso("Despejamos x.", r`80 = 2x \Rightarrow x = 40`),
    ], "Es el único punto crítico.")],
    [4, duda("ing-segunda", "¿Por qué segunda derivada negativa es máximo?", [
      paso("Vemos que la derivada decrece: pasa de positiva a negativa en 40.", r`I''(x) < 0`),
      paso("Comprobamos que la función sube antes de 40 y baja después.", r`I' > 0\ \text{y luego}\ I' < 0`),
    ], "La gráfica es una parábola abierta hacia abajo.")],
    [5, duda("ing-dominio", "¿Está 40 dentro de los valores posibles?", [
      paso("Comprobamos que hay más de 30 personas.", r`40 \ge 30`),
      paso("Y comprobamos que el precio sigue siendo positivo.", r`80 - 40 = 40 > 0`),
    ], "Sí: el máximo es válido.")],
  ]),
  ejercicio(16, "racional", [
    [1, duda("rac-dominio", "¿Por qué solo se quita el 1?", [
      paso("Igualamos el denominador a cero.", r`x - 1 = 0 \Rightarrow x = 1`),
      paso("Comprobamos que el numerador no da problemas en ningún punto.", r`x^2 + 1 > 0`),
    ], "Un polinomio está definido en todo ℝ.")],
    [2, duda("rac-laterales", "¿Cómo se sabe el signo del infinito?", [
      paso("Miramos por la izquierda: x − 1 es negativo y pequeño.", r`\frac{2}{0^-} \to -\infty`),
      paso("Miramos por la derecha: positivo y pequeño.", r`\frac{2}{0^+} \to +\infty`),
    ], "El numerador vale 2 en x = 1.")],
    [3, duda("rac-m", "¿Por qué m = 1?", [
      paso("Dividimos f(x) entre x.", r`\frac{x^2 + 1}{x\,(x - 1)}`),
      paso("Comparamos los grados: los dos son 2, con coeficiente 1.", r`\frac{x^2}{x^2} = 1`),
    ], "m es la pendiente de la asíntota.")],
    [3, duda("rac-n", "¿Cómo sale f(x) − x?", [
      paso("Restamos poniendo denominador común.", r`\frac{x^2 + 1 - x\,(x - 1)}{x - 1}`),
      paso("Operamos arriba.", r`\frac{x + 1}{x - 1} \to 1`),
    ], "Así n = 1 y la asíntota es y = x + 1.")],
    [3, duda("rac-horizontal", "¿Por qué no tiene asíntota horizontal?", [
      paso("Calculamos el límite en el infinito.", r`\lim_{x \to \pm\infty} \frac{x^2 + 1}{x - 1} = \pm\infty`),
      paso("Como el grado de arriba es uno más, vemos que crece como una recta.", r`2 = 1 + 1`),
    ], "Con oblicua no hay horizontal en ese lado.")],
    [4, duda("rac-cociente", "¿Cómo sale el numerador de f′?", [
      paso("Aplicamos la regla del cociente.", r`\frac{2x\,(x - 1) - (x^2 + 1)}{(x - 1)^2}`),
      paso("Operamos arriba.", r`2x^2 - 2x - x^2 - 1 = x^2 - 2x - 1`),
    ], "Las raíces salen con la fórmula de segundo grado.")],
    [4, duda("rac-raices", "¿Cómo salen 1 ± √2?", [
      paso("Usamos la fórmula de la ecuación de segundo grado.", r`x = \frac{2 \pm \sqrt{4 + 4}}{2}`),
      paso("Simplificamos la raíz de 8.", r`\frac{2 \pm 2\sqrt{2}}{2} = 1 \pm \sqrt{2}`),
    ], "Valen aproximadamente −0,41 y 2,41.")],
    [5, duda("rac-signo", "¿Cómo se ve el signo de f′?", [
      paso("Vemos que el denominador es un cuadrado, siempre positivo.", r`(x - 1)^2 > 0`),
      paso("Miramos el numerador, una parábola abierta hacia arriba: positiva fuera de sus raíces.", r`x^2 - 2x - 1`),
    ], "Positiva, negativa, negativa (tras la asíntota) y positiva.")],
    [5, duda("rac-valor", "¿Cómo sale f(1 + √2)?", [
      paso("Calculamos el numerador.", r`(1 + \sqrt{2})^2 + 1 = 4 + 2\sqrt{2}`),
      paso("Dividimos entre √2.", r`\frac{4 + 2\sqrt{2}}{\sqrt{2}} = 2\sqrt{2} + 2`),
    ], "El mínimo vale unos 4,83 y el máximo unos −0,83.")],
  ]),
];

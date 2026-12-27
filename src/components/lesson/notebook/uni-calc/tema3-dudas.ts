import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 9 lecciones del Tema 3 de Cálculo (sucesiones y series), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

export const S01_DOUBTS: Pages = [
  [
    { id: "funcion", label: "¿Una sucesión es una función?", message: "Sí: una función que solo está definida en los naturales. Por eso se dibuja con puntos sueltos." },
    { id: "recurrencia", label: "¿Qué es una sucesión por recurrencia?", message: "La que da el primer término y una regla para obtener cada término a partir del anterior, como aₙ₊₁ = √(2 + aₙ)." },
  ],
  [
    { id: "n0-depende", label: "¿Por qué n₀ depende de ε?", message: "Porque cuanto más estrecha es la banda, más lejos hay que ir para que todos los términos queden dentro." },
    { id: "unico", label: "¿Por qué el límite es único?", message: "Si hubiera dos, una banda más estrecha que la mitad de su distancia no podría contener los términos cerca de los dos a la vez." },
  ],
  [
    { id: "oscilante", label: "¿Oscilante es lo mismo que divergente?", message: "No: divergente es que se va a +∞ o −∞; oscilante es que no tiene límite, ni finito ni infinito." },
    { id: "valor-absoluto", label: "¿Por qué aₙ → 0 equivale a |aₙ| → 0?", message: "Porque |aₙ − 0| es lo mismo que ||aₙ| − 0|: la distancia a 0 no cambia al quitar el signo." },
  ],
  [
    { id: "parte-entera", label: "¿Por qué la parte entera?", message: "Porque n₀ tiene que ser natural; con n > g(ε), basta con que n₀ sea el mayor entero que no supera g(ε)." },
    { id: "no-exacto", label: "¿Tiene que ser el menor n₀?", message: "No: la definición pide que exista alguno. Cualquier n₀ mayor también vale." },
  ],
  [
    { id: "reto-distancia", label: "¿Cuánto vale |aₙ − 2|?", message: "(2n + 1)/n − 2 = 1/n: la distancia al límite es 1/n." },
    { id: "reto-despejar", label: "¿Cómo despejo n?", message: "1/n < 0,1 equivale a n > 10." },
  ],
];

export const S02_DOUBTS: Pages = [
  [
    { id: "convergente-acotada", label: "¿Por qué toda convergente está acotada?", message: "Desde un n₀ todos los términos están a menos de 1 del límite; los anteriores son un número finito, así que también caben entre dos alturas." },
    { id: "cota-no-unica", label: "¿Hay una sola cota?", message: "No: si b es cota superior, cualquier número mayor también lo es. La menor se llama supremo." },
  ],
  [
    { id: "cociente", label: "¿Cuándo sirve el cociente aₙ₊₁/aₙ?", message: "Con términos positivos: si es mayor o igual que 1, crece; si es menor o igual que 1, decrece." },
    { id: "a-partir", label: "¿Y si solo crece a partir de un término?", message: "El teorema sigue valiendo: los primeros términos no cambian el límite." },
  ],
  [
    { id: "supremo", label: "¿Por qué el límite es la menor cota?", message: "Una creciente se va acercando a cualquier altura que todavía no ha superado; se queda pegada a la menor que nunca pasa." },
    { id: "no-dice", label: "¿El teorema dice cuánto vale el límite?", message: "No: solo que existe. Para calcularlo, se pasa al límite en la recurrencia." },
  ],
  [
    { id: "pasar-limite", label: "¿Por qué podemos pasar al límite en la recurrencia?", message: "Si aₙ → l, también aₙ₊₁ → l; y si g es continua, g(aₙ) → g(l). Queda l = g(l)." },
    { id: "dos-soluciones", label: "¿Y si l = g(l) tiene dos soluciones?", message: "Se descarta la que no cumple la cota o el sentido: en l = √(2 + l), l = −1 no vale porque los términos son positivos." },
  ],
  [
    { id: "reto-ecuacion", label: "¿Cómo se resuelve l = √(2 + l)?", message: "Elevando al cuadrado: l² − l − 2 = 0, con soluciones 2 y −1." },
    { id: "reto-creciente", label: "¿Por qué crece?", message: "a₂ = √2 > a₁ = 0, y si aₙ > aₙ₋₁, la raíz de 2 + aₙ es mayor que la de 2 + aₙ₋₁." },
  ],
];

export const S03_DOUBTS: Pages = [
  [
    { id: "funcion-sucesion", label: "¿Por qué puedo usar L'Hôpital si n no es continua?", message: "No se deriva respecto de n: se calcula el límite de la función de x, y si existe, la sucesión tiene el mismo límite." },
    { id: "reciproco", label: "¿Y al revés?", message: "No vale: sen(πn) es 0 para todo n, pero sen(πx) no tiene límite en +∞." },
  ],
  [
    { id: "por-que-e", label: "¿De dónde sale la fórmula con e?", message: "Se escribe aₙ elevado a bₙ como e elevado a bₙ ln aₙ, y ln aₙ es equivalente a aₙ − 1 cuando aₙ → 1." },
    { id: "uno-infinito", label: "¿Por qué 1 elevado a infinito no es 1?", message: "Porque la base no es 1, solo se acerca: un poco más de 1 multiplicado muchísimas veces puede dar cualquier cosa." },
  ],
  [
    { id: "sumas", label: "¿Solo se cambian en productos y cocientes?", message: "Sí: en sumas y restas cambiar un infinitésimo por otro equivalente puede dar un resultado falso." },
    { id: "stolz-cuando", label: "¿Cuándo uso Stolz?", message: "Cuando hay una suma de n términos que no se sabe sumar, dividida entre algo que diverge." },
  ],
  [
    { id: "infinito-menos", label: "¿Y la indeterminación ∞ − ∞?", message: "Con raíces, se multiplica y divide por el conjugado; con fracciones, se pone denominador común." },
    { id: "grados", label: "¿Y los cocientes de polinomios en n?", message: "Se comparan los grados, como con funciones: manda el término de mayor grado." },
  ],
  [
    { id: "reto-exponente", label: "¿Cuánto vale el exponente de e?", message: "lím n · (k/n) = k: el límite es e elevado a k." },
    { id: "reto-negativo", label: "¿Y con k negativo?", message: "También vale: (1 − 1/n)ⁿ tiende a e elevado a −1." },
  ],
];

export const S04_DOUBTS: Pages = [
  [
    { id: "serie-sucesion", label: "¿Una serie es una sucesión?", message: "Sí: la de sus sumas parciales. Que la serie converja es que esa sucesión tenga límite finito." },
    { id: "infinitos", label: "¿Cómo puede ser finita la suma de infinitos números?", message: "Si los términos se hacen pequeños lo bastante deprisa, cada uno añade tan poco que las sumas se acercan a un número." },
  ],
  [
    { id: "por-que-cero", label: "¿Por qué si converge, aₙ → 0?", message: "Porque aₙ = sₙ − sₙ₋₁, y si las dos sumas tienden a s, su diferencia tiende a 0." },
    { id: "armonica", label: "¿Por qué diverge la armónica?", message: "Agrupando: 1/3 + 1/4 > 1/2, de 1/5 a 1/8 > 1/2… se suman infinitos bloques de más de 1/2." },
  ],
  [
    { id: "formula", label: "¿De dónde sale la suma parcial?", message: "sₙ − r sₙ deja solo el primero y el último término: a₁ − a₁rⁿ. Se despeja sₙ." },
    { id: "primer-termino", label: "¿Y si empieza en n = 0 o en n = 2?", message: "La suma es el primer término que aparece entre 1 − r; cambia el numerador, no la razón." },
  ],
  [
    { id: "telescopica", label: "¿Qué es una serie telescópica?", message: "Aquella cuyo término es bₙ − bₙ₊₁: al sumar, se cancelan todos menos el primero y el último." },
    { id: "fracciones", label: "¿Cómo se ve que es telescópica?", message: "Con fracciones simples: 1/(n(n + 1)) = 1/n − 1/(n + 1)." },
  ],
  [
    { id: "reto-suma", label: "¿Cuánto suma con razón r?", message: "El primer término es 1: la suma es 1/(1 − r)." },
    { id: "reto-despejar", label: "¿Cómo despejo r?", message: "1/(1 − r) = 4 da 1 − r = 1/4." },
  ],
];

export const S05_DOUBTS: Pages = [
  [
    { id: "no-oscila", label: "¿Por qué no puede oscilar?", message: "Porque las sumas parciales crecen siempre: una sucesión creciente o está acotada y converge, o se va a +∞." },
    { id: "rectangulos", label: "¿Por qué los rectángulos quedan bajo la curva?", message: "Con f decreciente, en [n − 1; n] la curva está por encima de f(n), la altura del rectángulo." },
  ],
  [
    { id: "integral-tema2", label: "¿De dónde sale p > 1?", message: "La integral de 1/xᵖ desde 1 converge justo si p > 1, como vimos en las impropias del Tema 2." },
    { id: "suma-no-integral", label: "¿La suma es igual a la integral?", message: "No: tienen el mismo carácter, pero distinto valor. 1/n² suma π²/6 y su integral desde 1 vale 1." },
  ],
  [
    { id: "L-cero", label: "¿Y si L = 0?", message: "aₙ es mucho menor que bₙ: si Σbₙ converge, Σaₙ también; pero si Σbₙ diverge no se sabe nada." },
    { id: "elegir-b", label: "¿Con qué serie comparo?", message: "Casi siempre con 1/nᵖ, con p el grado de abajo menos el de arriba." },
  ],
  [
    { id: "raices", label: "¿Y si hay raíces?", message: "Se cuentan como potencias de exponente fraccionario: √n es n elevado a 1/2." },
    { id: "logaritmos", label: "¿Y con logaritmos?", message: "Crecen más despacio que cualquier potencia; a veces hay que usar el criterio de la integral." },
  ],
  [
    { id: "reto-area", label: "¿Cuánto vale el área bajo 1/xᵖ desde 1?", message: "1/(p − 1) si p > 1, e infinita si p ≤ 1." },
    { id: "reto-escalones", label: "¿Qué tienen que ver los rectángulos?", message: "Son los términos 1/2ᵖ, 1/3ᵖ…: su suma es menor que el área, así que si el área es finita, la serie converge." },
  ],
];

export const S06_DOUBTS: Pages = [
  [
    { id: "geometrica", label: "¿Por qué se parece a una geométrica?", message: "Si el cociente se acerca a l, a la larga cada término es casi l veces el anterior, como en una geométrica de razón l." },
    { id: "factorial", label: "¿Cómo se simplifica el factorial?", message: "(n + 1)!/n! = n + 1: solo queda el último factor." },
  ],
  [
    { id: "raiz-cuando", label: "¿Cuándo uso la raíz en vez del cociente?", message: "Cuando todo el término está elevado a n: la raíz n-ésima lo quita de golpe." },
    { id: "raiz-n", label: "¿Cuánto vale la raíz n-ésima de n?", message: "Tiende a 1, como la de cualquier polinomio en n." },
  ],
  [
    { id: "polinomios", label: "¿Por qué con polinomios el cociente da 1?", message: "P(n + 1)/P(n) tiene el mismo grado arriba y abajo y el mismo coeficiente principal: tiende a 1." },
    { id: "que-hago", label: "¿Qué hago si da 1?", message: "Comparación con 1/nᵖ, criterio de la integral o condición necesaria." },
  ],
  [
    { id: "mezcla", label: "¿Y si hay factorial y potencia de n?", message: "Cociente: los dos se simplifican bien al dividir." },
    { id: "signos", label: "¿Sirven con términos negativos?", message: "Se aplican a |aₙ|: si da menor que 1, la serie converge absolutamente." },
  ],
  [
    { id: "reto-cociente", label: "¿Cuánto vale el cociente?", message: "(n + 1)²/(n² c), que tiende a 1/c." },
    { id: "reto-c-uno", label: "¿Por qué no vale c = 1?", message: "El cociente tiende a 1 y el criterio no decide; pero el término es n², que no tiende a 0: diverge." },
  ],
];

export const S07_DOUBTS: Pages = [
  [
    { id: "por-que", label: "¿Por qué la absoluta implica la normal?", message: "Los términos positivos y los negativos suman, cada grupo, menos que Σ|aₙ|: los dos grupos convergen y su diferencia también." },
    { id: "condicional", label: "¿Qué es convergencia condicional?", message: "Converger con signos pero no sin ellos, como 1 − 1/2 + 1/3 − …" },
  ],
  [
    { id: "decreciente", label: "¿Por qué hace falta que decrezca?", message: "Para que cada salto sea más corto que el anterior y las sumas se vayan encerrando alrededor de S." },
    { id: "ln2", label: "¿Por qué suma ln 2?", message: "Es el desarrollo de ln(1 + x) en x = 1, que está en el borde de su intervalo de convergencia." },
  ],
  [
    { id: "entre", label: "¿Por qué S está entre dos sumas seguidas?", message: "Las sumas impares bajan y las pares suben, y las dos se acercan a S: S queda siempre en medio." },
    { id: "signo-error", label: "¿Se sabe si me paso o me quedo corto?", message: "Sí: si el último término sumado es positivo, la suma parcial se pasa de S." },
  ],
  [
    { id: "orden", label: "¿Por qué miro primero los valores absolutos?", message: "Porque si convergen se acaba antes, y además se puede reordenar la serie sin cambiar su suma." },
    { id: "no-alternada", label: "¿Y si los signos no alternan?", message: "Leibniz no sirve: se estudia la convergencia absoluta." },
  ],
  [
    { id: "reto-cota", label: "¿Cuál es la cota del error con n términos?", message: "El primer término que no se suma: 1/(n + 1)." },
    { id: "reto-despejar", label: "¿Cómo despejo n?", message: "1/(n + 1) < 0,1 equivale a n + 1 > 10." },
  ],
];

export const S08_DOUBTS: Pages = [
  [
    { id: "funcion", label: "¿Por qué una serie de potencias es una función?", message: "Para cada x da una serie numérica; donde converge, su suma es el valor de la función en x." },
    { id: "centro", label: "¿Siempre converge en el centro?", message: "Sí: en x₀ todos los términos son 0 salvo el primero." },
  ],
  [
    { id: "radio-raiz", label: "¿De dónde sale R = 1/L?", message: "Aplicando la raíz a |aₙ||x − x₀|ⁿ sale L|x − x₀|, que es menor que 1 si |x − x₀| < 1/L." },
    { id: "simetrico", label: "¿Por qué el intervalo es simétrico?", message: "Porque solo depende de |x − x₀|: la distancia al centro." },
  ],
  [
    { id: "extremos", label: "¿Por qué los extremos son aparte?", message: "Allí la raíz da exactamente 1 y el criterio no decide." },
    { id: "cuatro", label: "¿Qué puede pasar en los extremos?", message: "Cualquier cosa: converger en los dos, en uno o en ninguno." },
  ],
  [
    { id: "potencias-pares", label: "¿Y si solo hay potencias pares?", message: "Se aplica la raíz o el cociente a todo el término, con x dentro: sale una condición sobre |x|²." },
    { id: "factorial", label: "¿Y si hay n! en el denominador?", message: "L = 0 y el radio es infinito: converge para todo x." },
  ],
  [
    { id: "reto-radio", label: "¿Cuánto vale el radio?", message: "La raíz n-ésima de 1/3ⁿ es 1/3: R = 3." },
    { id: "reto-extremo", label: "¿Converge en x = 4?", message: "No: queda 1 + 1 + 1 + …, que diverge. El extremo no entra." },
  ],
];

export const S09_DOUBTS: Pages = [
  [
    { id: "mismo-radio", label: "¿Por qué no cambia el radio?", message: "Multiplicar o dividir aₙ por n no cambia la raíz n-ésima en el límite: la de n tiende a 1." },
    { id: "constante", label: "¿Y la constante de integración?", message: "Se fija con el valor en el centro: arctg 0 = 0, así que la constante es 0." },
  ],
  [
    { id: "coincide", label: "¿La serie de Taylor siempre coincide con f?", message: "No: solo donde el resto de Taylor tiende a 0. Hay funciones cuya serie no coincide con ellas fuera del centro." },
    { id: "coeficientes", label: "¿Por qué aₙ = f⁽ⁿ⁾(x₀)/n!?", message: "Al derivar n veces y evaluar en x₀ solo sobrevive el término n, multiplicado por n!." },
  ],
  [
    { id: "par-impar", label: "¿Por qué el seno solo tiene potencias impares?", message: "Porque es una función impar: su desarrollo no puede tener potencias pares." },
    { id: "ln-intervalo", label: "¿Por qué ln(1 + x) incluye x = 1?", message: "En x = 1 queda la alternada 1 − 1/2 + 1/3 − …, que converge por Leibniz." },
  ],
  [
    { id: "sustituir", label: "¿Puedo sustituir x por otra cosa?", message: "Sí: e elevado a −x² sale cambiando x por −x² en la de eˣ, con el intervalo trasladado." },
    { id: "multiplicar", label: "¿Y si f es xᵏ por una conocida?", message: "Se multiplica cada término por xᵏ: los exponentes suben k." },
  ],
  [
    { id: "reto-alternada", label: "¿Por qué uso la cota de Leibniz?", message: "En x = 0,5 los términos alternan de signo y decrecen hacia 0: el error es menor que el primero que no se suma." },
    { id: "reto-termino", label: "¿Cuál es el primer término que no sumo?", message: "Con N términos, 0,5 elevado a 2N + 1 entre 2N + 1." },
  ],
];

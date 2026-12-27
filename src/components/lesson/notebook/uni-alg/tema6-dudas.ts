import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 9 lecciones del Tema 6 de Álgebra Lineal (geometría euclídea), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const F01_DOUBTS: Pages = [
  [
    d("solo-primero", "¿Por qué solo se pide que sea lineal en el primer vector?", "Porque es simétrico: al cambiar el orden, lo que vale para el primero vale también para el segundo."),
    d("complejos", "¿Por qué el espacio tiene que ser real?", "Porque hay que poder decir que x · x es positivo, y los números complejos no se ordenan."),
  ],
  [
    d("integral", "¿Por qué la integral es definida positiva?", "p · p es la integral de p², que nunca es negativa. Solo da 0 si p es 0 en todo el intervalo, y un polinomio así es el nulo."),
    d("traza", "¿Qué calcula la traza de AᵗB?", "La suma de los productos de los números que ocupan el mismo sitio en A y en B: es el producto usual escribiendo cada matriz como una lista."),
  ],
  [
    d("para-que-otro", "¿Para qué se usa un producto que no es el usual?", "Aparece, por ejemplo, al escribir el producto usual en una base que no es ortonormal. En los exámenes sale casi siempre."),
    d("recuperar", "¿De dónde sale esa fórmula de la nota?", "De desarrollar (x + y)² = x² + 2 x · y + y² y despejar x · y."),
  ],
  [
    d("cuadrado-completo", "¿Cómo se completa el cuadrado?", "(x₁ − x₂)² ya da x₁² − 2x₁x₂ + x₂². De los 4x₂² quedan 3x₂²."),
    d("si-negativo", "¿Y si saliera un cuadrado con signo menos?", "No sería producto escalar: habría vectores con x · x negativo."),
  ],
  [d("reto-recta", "¿Cómo encuentro y sin probar?", "x · y = 2y₁ + y₂ = 5. Da un valor a y₁ y despeja: con y₁ = 1 sale y₂ = 3, y con y₁ = 2, y₂ = 1.")],
];

export const F02_DOUBTS: Pages = [
  [
    d("mitad", "¿Por qué se reparte entre dos el producto cruzado?", "Porque x₁x₂ sale dos veces: de la posición (1, 2) y de la (2, 1). Como G es simétrica, cada una lleva la mitad."),
    d("desde-producto", "¿Y si me dan x · y en vez del cuadrado?", "Entonces no hay que repartir: el coeficiente de xᵢyⱼ va tal cual en la posición (i, j)."),
  ],
  [
    d("orden", "¿Da igual empezar por la fila o por la columna?", "Sí: (XᵗG)Y y Xᵗ(GY) dan el mismo número. Lo que no se puede cambiar es el orden de las tres matrices."),
    d("coordenadas", "¿X son los vectores de ℝⁿ o sus coordenadas?", "Sus coordenadas en la base de G. Si el vector está escrito en otra base, antes hay que cambiarlo."),
  ],
  [
    d("traspuesta-no-inversa", "¿Por qué sale la traspuesta y no la inversa?", "Porque X va en fila: Xᵗ = (CX₁)ᵗ = X₁ᵗCᵗ. En un endomorfismo se despeja el resultado, y por eso aparece la inversa."),
    d("sin-matrices", "¿Se puede hacer sin multiplicar matrices?", "Sí: se calculan uno a uno los productos u₁ · u₁, u₁ · u₂ y u₂ · u₂. Es lo mismo, y sirve para comprobar."),
  ],
  [
    d("comprobar-13", "¿Cómo compruebo el 13?", "Es u₁ · u₁ con u₁ = (1, 2): 1 − 2 − 2 + 16 = 13."),
    d("volver", "¿Y si me dan G₁ y piden G?", "Se despeja con la inversa de C: G = (C⁻¹)ᵗ G₁ C⁻¹."),
  ],
  [d("reto-sistema", "¿Cómo saco u₂ sin probar?", "Con u₂ = (a, b): u₁ · u₂ = a + b = 2 y u₂ · u₂ = (a + b)² + b² = 5. Entonces b² = 1 y hay dos soluciones.")],
];

export const F03_DOUBTS: Pages = [
  [
    d("diagonal-cero", "¿Por qué no puede haber un 0 en la diagonal?", "Ese 0 sería e₂ · e₂, con e₂ no nulo. Un producto escalar no lo permite."),
    d("fuera-negativo", "¿Puede haber números negativos fuera de la diagonal?", "Sí: indican que el ángulo entre esos dos vectores de la base es mayor de 90°."),
  ],
  [
    d("no-basta-det", "¿Por qué no basta con el determinante?", "Con la diagonal (−1, −1) el determinante es 1, positivo, y x · x es negativo. Hay que mirar todos los menores."),
    d("cero-menor", "¿Y si un menor sale 0?", "Entonces no es un producto escalar: tienen que ser todos estrictamente positivos."),
  ],
  [
    d("faltan-cuadrados", "¿Y si salen menos cuadrados que incógnitas?", "No es producto escalar: x₁² − 2x₁x₂ + x₂² = (x₁ − x₂)² vale 0 en (1, 1), que no es nulo."),
    d("como-u2", "¿De dónde sale (−2, 1)?", "Las coordenadas nuevas son x₁ + 2x₂ y x₂. Al despejar, x₁ es la primera menos 2 veces la segunda: esos coeficientes dan (1, 0) y (−2, 1)."),
  ],
  [
    d("compensar", "¿Qué es «compensar lo que sobra»?", "(x + y − z)² trae también y², z² y −2yz, que no estaban así. Se restan para no cambiar q."),
    d("otra-base", "Me sale otra base, ¿está mal?", "No tiene por qué: si empiezas por otra variable salen otros cuadrados. Comprueba que CᵗGC es diagonal."),
  ],
  [d("reto-menores", "¿Cómo se calcula sin mover la regla?", "El primer menor es 1 y el segundo, 4 − a². Es positivo solo entre −2 y 2, así que en a = 2 y en a = −2 deja de serlo.")],
];

export const F04_DOUBTS: Pages = [
  [
    d("valor-absoluto", "¿Por qué el valor absoluto de a?", "Porque la norma es una longitud y no puede ser negativa: −2v mide el doble que v."),
    d("dos-unitarios", "¿Hay un solo vector unitario en una recta?", "Hay dos, uno en cada sentido: v dividido entre su norma y su opuesto."),
  ],
  [
    d("por-que-cs", "¿Por qué hace falta la desigualdad?", "Sin ella el cociente podría pasar de 1 y no sería el coseno de ningún ángulo."),
    d("signo-coseno", "¿Qué dice el signo del producto?", "Positivo, ángulo agudo; 0, recto; negativo, obtuso."),
  ],
  [
    d("tercer-dato", "¿Qué otros datos pueden dar?", "Que un subespacio es ortogonal a otro o cuánto vale una proyección. Cada condición se escribe como un producto escalar y da una ecuación."),
    d("comprobar-g", "¿Hay que comprobar G al final?", "Si queda un parámetro, sí: con los menores principales se ve para qué valores es un producto escalar."),
  ],
  [
    d("norma-cuadrado", "¿Por qué en la diagonal van 1, 2 y 4?", "Son las normas al cuadrado: 1², (√2)² y 2²."),
    d("fila-reutilizar", "¿Por qué se calcula la fila XᵗG?", "Porque con ella salen x · y y x · x sin repetir el producto por la matriz."),
  ],
  [d("reto-dos", "¿Cómo encuentro v?", "Norma √10 con componentes enteras: (±1, ±3) o (±3, ±1). Con 45°, u · v = √5 · √10 · (√2/2) = 5, que cumplen (3, 1) y (−1, 3).")],
];

export const F05_DOUBTS: Pages = [
  [
    d("nulo-ortogonal", "¿El vector nulo es ortogonal a todos?", "Sí, porque 0 · v = 0. Por eso, para asegurar que son independientes se pide que no sean nulos."),
    d("por-que-libres", "¿Por qué son independientes?", "Si au₁ + bu₂ = 0, al multiplicar por u₁ queda a(u₁ · u₁) = 0, y entonces a = 0. Igual con b."),
  ],
  [
    d("g-diagonal", "¿Por qué G sale diagonal?", "Fuera de la diagonal van los productos de vectores distintos, que son 0."),
    d("solo-ortogonal", "¿Y si la base es ortogonal, pero no ortonormal?", "Cada coordenada se divide entre el cuadrado de la norma: (v · u₁)/(u₁ · u₁)."),
  ],
  [
    d("mismo-subespacio", "¿Los vectores nuevos generan lo mismo?", "Sí: en cada paso, los k primeros nuevos generan lo mismo que los k primeros de partida."),
    d("orden-gs", "¿Importa el orden?", "Sale otra base si se cambia el orden, igual de válida. Conviene empezar por el vector con menos números."),
  ],
  [
    d("por-que-6", "¿Por qué se usa (1, −2, 1) y no la de fracciones?", "Porque cualquier múltiplo sigue siendo ortogonal a u₁. Eso sí, después hay que usar siempre el mismo."),
    d("con-otra-g", "¿Qué cambia con otro producto?", "Solo cómo se calculan v₂ · u₁ y u₁ · u₁: con XᵗGY."),
  ],
  [d("reto-k", "¿Cómo se calcula k?", "k = (v₂ · u₁)/(u₁ · u₁) = (6 + 4)/(4 + 1) = 2.")],
];

export const F06_DOUBTS: Pages = [
  [
    d("subespacio", "¿Por qué es un subespacio?", "Contiene al 0, y si w y w′ dan 0 con todo U, cualquier combinación suya también, porque el producto es lineal."),
    d("plano-plano", "¿Dos planos perpendiculares de ℝ³ son suplementos?", "No: las dimensiones tendrían que sumar 3. El suplemento de un plano es una recta."),
  ],
  [
    d("implicitas", "¿Por qué los coeficientes de las implícitas dan el suplemento?", "x − 2y + z = 0 dice que (1, −2, 1) · (x, y, z) = 0. Con el producto usual, ese vector es ortogonal a todos los de U."),
    d("con-g-no", "¿Eso vale con otra G?", "No: hay que sacar una base de U y multiplicar por G."),
  ],
  [
    d("suplementario", "¿Es lo mismo suplementario que suplemento ortogonal?", "No. Suplementarios hay muchos: cualquiera que con U dé suma directa y llene V. El ortogonal es uno solo."),
    d("interseccion", "¿Por qué solo comparten el 0?", "Un vector que esté en los dos es ortogonal a sí mismo: v · v = 0, y eso solo pasa con el nulo."),
  ],
  [
    d("fila-g", "¿Por qué se multiplica por G a la derecha?", "El producto es uᵗGX. Los números que quedan delante de X son la fila uᵗG."),
    d("comprobar-w", "¿Cómo lo compruebo?", "Calcula (1, 0, −1)G = (1, 1, −1) y multiplícalo por cada vector de la base de U: 1 − 1 = 0 y 1 − 1 = 0."),
  ],
  [d("reto-fila", "¿Cuál es la ecuación?", "(1, 1)G = (2, 3), así que es 2x + 3y = 0. Un punto de esa recta es (3, −2).")],
];

export const F07_DOUBTS: Pages = [
  [
    d("dividir-uu", "¿Por qué se divide entre u · u?", "Para que el resultado no dependa de lo largo que sea u. Si u es unitario, u · u = 1 y no hace falta."),
    d("k-negativo", "¿Y si k sale negativo?", "La proyección cae en la recta de u, pero en sentido contrario: el ángulo entre v y u es obtuso."),
  ],
  [
    d("v-en-u", "¿Y si v ya está en U?", "Entonces su proyección es él mismo, y v − p = 0."),
    d("base-no-ortogonal", "¿Por qué no puedo sumar si la base no es ortogonal?", "Porque se cuenta dos veces la parte que comparten los dos vectores. Con la base ortogonal no comparten nada."),
  ],
  [
    d("mas-cercano", "¿Por qué es el más cercano?", "Si q es otro vector de U, v − q es la hipotenusa de un triángulo rectángulo con cateto v − p: mide más."),
    d("cuando-atajo", "¿Cuándo conviene el atajo?", "Cuando el suplemento tiene menos dimensión que U. Con un plano de ℝ³ pasa siempre."),
  ],
  [
    d("sistema-gram", "¿Qué matriz tiene ese sistema?", "La de Gram de la base de U. Como los vectores son libres, es inversible y hay una sola solución."),
    d("con-suplemento", "¿Cómo se haría con el suplemento?", "Un vector ortogonal a U es n = (1, −1, 1). v · n = −3 y n · n = 3, así que v − p = −n = (−1, 1, −1)."),
  ],
  [d("reto-suma", "¿Cómo encuentro v?", "Es (2, 2) más un vector ortogonal a (1, 1) de norma √2: (1, −1) o (−1, 1). Salen (3, 1) y (1, 3).")],
];

export const F08_DOUBTS: Pages = [
  [
    d("operador", "¿Qué es un operador?", "Aquí, lo mismo que un endomorfismo: una aplicación lineal de V en V."),
    d("todos-vectores", "¿Hay que probarlo con todos los vectores?", "Basta con los de una base, y eso es justo lo que hace el criterio con matrices."),
  ],
  [
    d("de-donde", "¿De dónde sale GA = AᵗG?", "u · T(v) = XᵗGAY y T(u) · v = (AX)ᵗGY = XᵗAᵗGY. Como tienen que coincidir siempre, las matrices de en medio son iguales."),
    d("ga-simetrica", "¿Por qué equivale a que GA sea simétrica?", "Porque (GA)ᵗ = AᵗGᵗ = AᵗG, ya que G es simétrica."),
  ],
  [
    d("prueba-ortogonal", "¿Por qué son ortogonales?", "λ(u · v) = T(u) · v = u · T(v) = μ(u · v). Si λ y μ son distintos, u · v tiene que ser 0."),
    d("al-reves", "Si T es diagonalizable, ¿es simétrico?", "No siempre: hace falta que la base de vectores propios se pueda elegir ortogonal."),
  ],
  [
    d("orden-ga", "¿Puedo calcular AG en vez de GA?", "No. El criterio es con GA; con AG saldría otra condición."),
    d("dos-ecuaciones", "¿Por qué hay tres comparaciones?", "En orden 3 hay tres parejas fuera de la diagonal: (1, 2), (1, 3) y (2, 3)."),
  ],
  [d("reto-ga", "¿Qué se iguala?", "GA tiene a en la posición (1, 2) y 2 · 1 = 2 en la (2, 1). Tienen que ser iguales.")],
];

export const F09_DOUBTS: Pages = [
  [
    d("sentido", "¿Qué añade el «si y solo si»?", "Que también vale al revés: si hay una base ortonormal de vectores propios, en ella G = I y A = D, y GA es simétrica."),
    d("producto-importa", "¿La base depende del producto escalar?", "Sí. Los vectores propios no, pero que sean ortogonales y unitarios se mide con el producto dado."),
  ],
  [
    d("por-que-dentro", "¿Por qué solo dentro de cada subespacio?", "Mezclar vectores propios de valores distintos da vectores que ya no son propios. Y no hace falta: ya son ortogonales."),
    d("dimension-uno", "¿Y si todos son de dimensión 1?", "Entonces no hay que ortogonalizar: solo se divide cada vector entre su norma."),
  ],
  [
    d("dos-formulas", "¿Por qué no se usa la misma fórmula?", "Una matriz de endomorfismo recibe un vector y da otro vector, y una de Gram recibe dos y da un número. Por eso una lleva la inversa y la otra la traspuesta."),
    d("solo-ortogonal", "¿Y si la base es ortogonal sin normalizar?", "D es la misma, pero PᵗGP sale diagonal con las normas al cuadrado en vez de la identidad."),
  ],
  [
    d("propio-sigue", "¿(−4, −2, 1) sigue siendo propio?", "Sí: es combinación de dos vectores de S(−1) y cumple x = 2y."),
    d("comprobar-dos", "¿Cómo compruebo que (−2, 0, 1) es ortogonal a (2, 1, 0)?", "Con la fila (2, 1, 0)G = (1, −1, 2): el producto es −2 + 0 + 2 = 0."),
  ],
  [d("reto-propio", "¿Hacia dónde llevo u₁?", "Hacia la recta propia de 3: (A − 3I)X = 0 da −x + 2y = 0, y un punto de ella es (2, 1).")],
];

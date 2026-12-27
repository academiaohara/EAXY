import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 5 de Álgebra Lineal (diagonalización), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const d = (id: string, label: string, message: string, detail?: string[]): NotebookDoubt => ({ id, label, message, ...(detail ? { detail } : {}) });

export const E01_DOUBTS: Pages = [
  [
    d("no-nulo", "¿Por qué el vector nulo no vale?", "Porque T(0) = 0 = λ · 0 se cumple con cualquier λ: no diría nada de T. El valor propio sí puede ser 0; el vector, no."),
    d("endomorfismo", "¿Por qué hace falta un endomorfismo?", "Para comparar T(v) con v tienen que estar en el mismo espacio. Si T va de ℝ³ a ℝ², T(v) no puede ser un múltiplo de v."),
  ],
  [
    d("cuantos", "¿Cuántos vectores propios tiene un valor propio?", "Infinitos: todos los múltiplos no nulos de uno de ellos también lo son. Por eso se da una base de S(λ) y no un vector."),
    d("suma-distintos", "¿Por qué la suma no es propia si los valores son distintos?", "T(u + v) = λu + μv. Para que fuera un múltiplo de u + v haría falta λ = μ, porque u y v son libres."),
  ],
  [
    d("cero", "¿Un valor propio puede ser 0?", "Sí. Quiere decir que hay un vector no nulo con T(v) = 0, es decir, que el núcleo no es solo el 0."),
    d("negativo", "¿Un valor propio negativo cambia la recta?", "No: cambia el sentido, pero T(v) sigue en la recta de v."),
  ],
  [
    d("como-lambda", "¿Cómo saco λ una vez multiplicado?", "Divide una componente de Av entre la misma de v, si no es 0, y comprueba que con las demás sale el mismo número."),
    d("mismo-valor", "¿Y si u y v tuvieran el mismo valor propio?", "Entonces u + v sí sería vector propio, con ese mismo valor: estaría en el mismo subespacio."),
  ],
  [d("reto-cuenta", "¿Cómo encuentro v sin probar?", "T(v) = −v da 2y = −x y x + y = −y. Las dos dicen lo mismo: x + 2y = 0. Un punto de esa recta es (−2; 1).")],
];

export const E02_DOUBTS: Pages = [
  [
    d("identidad", "¿Por qué aparece la I?", "Porque a una matriz no se le puede restar un número. λv se escribe como λIv y así se saca v factor común."),
    d("determinante-cero", "¿Por qué el determinante tiene que ser 0?", "Si no lo fuera, el sistema homogéneo solo tendría la solución v = 0, y el vector nulo no es propio."),
  ],
  [
    d("signo", "¿Es lo mismo det(λI − A)?", "Tiene las mismas raíces. En orden par sale igual y en orden impar sale con el signo cambiado."),
    d("semejantes", "¿Por qué las semejantes tienen el mismo polinomio?", "Porque P⁻¹AP − λI = P⁻¹(A − λI)P, y el determinante de P⁻¹ se cancela con el de P."),
  ],
  [
    d("traza", "¿Qué es la traza?", "La suma de los números de la diagonal principal. Sirve para comprobar: tiene que ser la suma de los valores propios con su multiplicidad."),
    d("gauss", "¿Puedo escalonar A antes de buscar los valores propios?", "No. Las operaciones de fila sobre A cambian sus valores propios. Sí se pueden usar para calcular el determinante de A − λI."),
  ],
  [
    d("sumar-columnas", "¿Por qué se suman las columnas?", "Porque todas las filas suman lo mismo, −λ. Así queda −λ en toda la primera columna y salen ceros al restar filas."),
    d("no-desarrollar", "¿Y si desarrollo por Sarrus?", "También sale, pero queda un polinomio de grado 3 sin factorizar y hay que buscar sus raíces."),
  ],
  [d("reto-raices", "¿Cómo encuentro λ sin mover la regla?", "La traza es 5 y el determinante, 4: λ² − 5λ + 4 = 0. Las raíces son 1 y 4.")],
];

export const E03_DOUBTS: Pages = [
  [
    d("fila-nula", "¿Por qué tiene que salir una fila nula?", "Porque se ha elegido λ para que det(A − λI) = 0: el rango es menor que n y sobra al menos una fila."),
    d("otra-base", "Me sale otra base, ¿está mal?", "Puede estar bien: un subespacio tiene muchas bases. Comprueba que tus vectores cumplen las ecuaciones y que son libres."),
  ],
  [
    d("algebraica", "¿Cuál es la que manda?", "La algebraica pone el máximo y la geométrica dice cuántos vectores propios libres hay de verdad."),
    d("simple", "¿Por qué con una raíz simple la dimensión es 1?", "Porque tiene que estar entre 1 y la multiplicidad, que es 1. No queda otra opción."),
  ],
  [
    d("distintos-libres", "¿Por qué son libres?", "Con dos: si v₂ = kv₁, al aplicar T saldría λ₂v₂ = λ₁v₂, y entonces λ₁ = λ₂.", ["Con más vectores se repite el mismo argumento."]),
    d("directa", "¿Qué significa que la suma sea directa?", "Que solo comparten el vector nulo. Un vector no puede ser propio de dos valores distintos."),
  ],
  [
    d("parametros", "¿Cómo saco dos vectores de una sola ecuación?", "Con z = −x − y, da primero x = 1, y = 0 y después x = 0, y = 1. Salen (1, 0, −1) y (0, 1, −1)."),
    d("comprobar", "¿Cómo compruebo un vector propio?", "Multiplica A por él: A(1, 0, −1) = (3, 0, −3), que es 3 veces el vector."),
  ],
  [d("reto-pasos", "¿Qué operaciones hago?", "Intercambia F₁ y F₂. Después, F₂ + 2F₁ y F₃ − F₁ hacen ceros en la primera columna, y F₃ + F₂ anula la última fila.")],
];

export const E04_DOUBTS: Pages = [
  [
    d("por-que-diagonal", "¿Por qué sale diagonal?", "La columna k de la matriz son las coordenadas de T(vₖ) = λₖvₖ en esa base: λₖ en el sitio k y ceros en el resto."),
    d("inversible", "¿Diagonalizable es lo mismo que inversible?", "No tienen que ver. La matriz nula es diagonal y no tiene inversa; la cizalladura tiene inversa y no es diagonalizable."),
  ],
  [
    d("dos-condiciones", "¿Para qué sirve la primera condición?", "Para que las multiplicidades sumen n en ese cuerpo. Con raíces complejas, en ℝ faltan vectores propios."),
    d("solo-dobles", "¿Tengo que calcular todos los subespacios?", "Para decidir si es diagonalizable, no: basta con los de los valores múltiples. Para dar P sí hacen falta todos."),
  ],
  [
    d("un-solo-valor", "¿Por qué con un solo valor propio tiene que ser λI?", "Si fuera diagonalizable, D sería λI y A = P(λI)P⁻¹ = λI. Así que ya tenía que ser λI."),
    d("triangular", "¿Una triangular siempre es diagonalizable?", "No: la cizalladura es triangular y no lo es. Si los números de la diagonal son todos distintos, sí."),
  ],
  [
    d("b-libre", "¿Por qué b no influye?", "Con a = 0 y c distinto de 1, las columnas de A − I son nulas menos la última: el rango es 1 con cualquier b."),
    d("c-uno", "¿Y si c = 1 y a = b = 0?", "Queda el 1 de la esquina: A − I tiene rango 1, dim S(1) = 2 y hacen falta 3."),
  ],
  [d("reto-pendiente", "¿Por qué se juntan las rectas?", "S(c) es la recta y = (c − 1)x. Con c = 1 su pendiente es 0 y coincide con S(1), que es y = 0.")],
];

export const E05_DOUBTS: Pages = [
  [
    d("p-o-inversa", "¿Es P⁻¹AP o PAP⁻¹?", "Con los vectores propios en las columnas de P es P⁻¹AP = D. P pasa de la base nueva a la vieja, A actúa y P⁻¹ vuelve a la nueva."),
    d("otra-p", "Mi P no coincide con la solución, ¿está mal?", "Puede estar bien: se puede cambiar un vector propio por un múltiplo o cambiar el orden. Lo que tiene que cuadrar es el orden de D."),
  ],
  [
    d("calcular-inversa", "¿Tengo que calcular P⁻¹?", "Solo si te piden A desde P y D o una potencia. Para diagonalizar basta con dar P y D."),
    d("ap-pd", "¿Por qué AP = PD comprueba lo mismo?", "La columna k de AP es Avₖ y la de PD es λₖvₖ. Que sean iguales es la definición de vector propio."),
  ],
  [
    d("cancelar", "¿Por qué se cancelan las del medio?", "A² = PDP⁻¹ · PDP⁻¹, y en medio queda P⁻¹P = I."),
    d("inversa-a", "¿Vale también para la inversa de A?", "Sí, si ningún valor propio es 0: A⁻¹ = PD⁻¹P⁻¹, con los inversos de los valores propios."),
  ],
  [
    d("orden", "¿Puedo poner el 2 primero?", "Sí, si pones (0, 1, 2) en la primera columna de P. La matriz A que sale es la misma."),
    d("comprobar-a", "¿Cómo compruebo A?", "A(0, 1, 2) tiene que dar (0, 2, 4), y A(1, 1, 1), el mismo vector."),
  ],
  [d("reto-rectas", "¿Dónde están los vectores propios de A?", "Los de 3 cumplen y = x y los de −1, y = −x. Vale cualquier punto no nulo de cada recta.")],
];

export const E06_DOUBTS: Pages = [
  [
    d("todos-giros", "¿Ningún giro tiene valores propios reales?", "Solo el de 0°, que es la identidad, y el de 180°, que es −I. En los demás ninguna recta queda fija."),
    d("dibujar-complejo", "¿Se puede dibujar un vector propio complejo?", "No en el plano real, porque sus componentes son complejas. Lo que se ve en el dibujo es el giro."),
  ],
  [
    d("multiplo-complejo", "Me sale otro vector propio, ¿está mal?", "Puede ser el mismo multiplicado por un complejo. Por ejemplo, (1, −i) por i da (i, 1)."),
    d("impar", "¿Por qué en orden impar hay uno real?", "Porque los no reales van de dos en dos: si el número total es impar, alguno queda sin pareja y es real."),
  ],
  [
    d("en-examen", "Si no dicen el cuerpo, ¿cuál uso?", "En un ℝ-espacio vectorial, ℝ. Si solo lo es en ℂ, conviene decir las dos cosas."),
    d("defecto", "¿Por qué ℂ no arregla la dimensión?", "Porque el rango de A − λI es el mismo en ℝ y en ℂ: siguen faltando vectores propios."),
  ],
  [
    d("una-fila", "¿Por qué basta con una fila?", "Porque det(A − λI) = 0 y las dos filas son proporcionales, aunque con complejos no se vea a simple vista."),
    d("comprobar-c", "¿Cómo compruebo v₁?", "A(1, 1 − i) = (1 + 2i, 3 + i), y (1 + 2i)(1 − i) = 3 + i. Coincide."),
  ],
  [d("reto-suma", "¿Cómo saco λ sin probar?", "La suma es el doble de la parte real: a = 1. El producto es a² + b² = 5, así que b² = 4.")],
];

export const E07_DOUBTS: Pages = [
  [
    d("comprobar-exp", "¿Por qué sale una exponencial?", "Porque la derivada de una exponencial es ella misma multiplicada por el número del exponente, justo lo que pide y′ = λy."),
    d("dimension-n", "¿Por qué el espacio de soluciones tiene dimensión n?", "Porque cada condición inicial Y(0) de ℝⁿ da una única solución: hay tantas soluciones como vectores Y(0)."),
  ],
  [
    d("derivar", "¿Cómo compruebo que es solución?", "Al derivar sale λ por la exponencial por v. Al multiplicar por A sale la exponencial por Av, que es lo mismo porque Av = λv."),
    d("no-diagonalizable", "¿Y si A no es diagonalizable?", "Faltan soluciones de este tipo y hay que buscar otras con x multiplicando a la exponencial. No entra en este tema."),
  ],
  [
    d("otro-punto", "¿Y si la condición no es en x = 0?", "Se sustituye ese valor de x en la solución general y se resuelve el sistema igual."),
    d("cruzarse", "¿Dos soluciones distintas se pueden cruzar?", "No: por cada punto pasa una sola trayectoria. Si compartieran un punto, serían la misma."),
  ],
  [
    d("lambda-cero", "¿Por qué con λ = 0 no hay exponencial?", "Porque el exponente es 0 · x = 0 y la exponencial vale 1: esas soluciones son constantes."),
    d("doble", "¿Por qué el 0 doble no da problemas?", "Porque S(0) tiene dimensión 2: hay dos vectores propios libres, uno para cada constante."),
  ],
  [d("reto-sistema", "¿Cómo saco C₁ y C₂?", "En x = 0 queda C₁(1, 1) + C₂(1, −1) = (3, 1). Sumando las dos ecuaciones, 2C₁ = 4; restando, 2C₂ = 2.")],
];

export const E08_DOUBTS: Pages = [
  [
    d("por-que-partes", "¿Por qué las dos partes son soluciones?", "Si Φ = U + iW cumple Φ′ = AΦ y A es real, al separar queda U′ = AU y W′ = AW."),
    d("conjugado-igual", "¿Por qué no uso también el conjugado?", "Su solución es la conjugada: tiene la misma parte real y la imaginaria con el signo cambiado. No es nueva."),
  ],
  [
    d("menos", "¿De dónde sale el signo menos?", "De multiplicar i por i: el producto de qi por i·sen bx da −q·sen bx, que es real."),
    d("otro-signo", "Me salen los signos cambiados, ¿está mal?", "No tiene por qué: otro vector propio u otro orden dan otro sistema fundamental del mismo espacio."),
  ],
  [
    d("i-final", "¿La i aparece en la solución final?", "No. La parte imaginaria es el número que multiplica a la i, sin la i. Si queda alguna, falta separar."),
    d("imaginario-puro", "¿Qué pasa si a = 0?", "La exponencial vale 1 y solo quedan senos y cosenos: la solución se repite sin crecer ni apagarse."),
  ],
  [
    d("vector-i", "¿Cómo sale (−i, 1, i)?", "La segunda fila de A − iI da −iy + z = 0, así que z = iy. Con la primera sale x = −iy; se toma y = 1."),
    d("comprobar-y1", "¿Cómo compruebo Y₁?", "Deriva: (cos x, −sen x, −cos x). La segunda ecuación dice y₂′ = y₃, y −sen x es la tercera componente."),
  ],
  [d("reto-cortes", "¿Cómo leo b en la gráfica?", "El coseno se anula por primera vez cuando bx = π/2. Si el primer corte está cerca de 0,79, b = 2.")],
];

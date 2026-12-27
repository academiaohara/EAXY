# Matemáticas II · Prácticas por concepto

[Índice de cursos](README.md) · [Ejemplo desarrollado · El depósito y la gráfica rota](../matematicas-bachillerato.md#curso-8) · [Criterios de diseño](../README.md)

**73 propuestas** para 12 temas y 144 lecciones. La numeración de las lecciones empieza en 1 dentro de cada tema. Cada fila reúne las lecciones que pueden compartir una práctica. Despliega las referencias para identificar cada una en el catálogo local.

<a id="temas"></a>

## Temas

1. [Matrices](#t1)
2. [Determinantes](#t2)
3. [Sistemas de ecuaciones lineales](#t3)
4. [Vectores en el espacio](#t4)
5. [Rectas y planos en el espacio](#t5)
6. [Geometría métrica en el espacio](#t6)
7. [Límites y continuidad](#t7)
8. [Derivadas](#t8)
9. [Representación de funciones](#t9)
10. [Integrales](#t10)
11. [Probabilidad y combinatoria](#t11)
12. [Distribuciones de probabilidad](#t12)

<a id="t1"></a>

## 1. Matrices

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–3 | **Estructura** | Superpón matrices con ejes rotulados. | Solo encajan sumas de igual dimensión. |
| 4–6 | **Producto** | Compón cizalla y giro en ambos órdenes. | Una malla testigo revela que el orden importa. |
| 7 | **Traspuesta** | Pliega la tabla por la diagonal. | La simétrica coincide con su reflejo. |
| 8–10 | **Inversa** | Aplica operaciones de fila a dos paneles. | Al obtener la identidad aparece la transformación inversa. |
| 11 | **Rango** | Colapsa una base mediante la matriz. | Se cuentan direcciones independientes. |
| 12 | **Grafos** | Ilumina recorridos de longitud dos. | La potencia de la matriz de adyacencia cuenta caminos con repetición. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Qué es una matriz · `concepto-matriz-2bach`
2. Tipos de matrices · `tipos-matrices-2bach`
3. Suma de matrices y producto por un número · `suma-escalar-2bach`
4. Producto de matrices · `producto-matrices-2bach`
5. Propiedades del producto: no conmuta · `propiedades-producto-2bach`
6. Potencias de una matriz · `potencias-matrices-2bach`
7. Matriz traspuesta, simétricas y antisimétricas · `traspuesta-simetricas-2bach`
8. La matriz inversa · `matriz-inversa-2bach`
9. Inversa por Gauss–Jordan · `inversa-gauss-jordan-2bach`
10. Ecuaciones matriciales · `ecuaciones-matriciales-2bach`
11. Rango de una matriz · `rango-matriz-2bach`
12. Grafos y matrices · `grafos-matrices-2bach`

</details>

[Volver a los temas](#temas)

<a id="t2"></a>

## 2. Determinantes

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–3 | **Determinante** | Arrastra columnas sobre una retícula. | El área orientada cambia de signo al permutarlas. |
| 4 | **Producto** | Transforma dos veces un cuadrado. | Las escalas de área se multiplican. |
| 5–7 | **Adjuntos** | Levanta una fila y tapa columnas. | El damero impone signos en cada menor. |
| 8 | **Parámetro** | Desplaza un vértice hasta anular el área. | Se localiza una matriz singular. |
| 9–10 | **Inversa** | Monta la adjunta y verifica el producto. | Aparece la identidad escalada por el determinante. |
| 11–12 | **Rango** | Busca el mayor menor no nulo. | Se comprueban los casos singulares por separado. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Determinantes de orden 2 y 3: regla de Sarrus · `concepto-determinante-2bach`
2. Propiedades (I): traspuesta, factor común y suma de líneas · `propiedades-det-1-2bach`
3. Propiedades (II): permutar, líneas iguales y combinaciones · `propiedades-det-2-2bach`
4. Determinante de un producto, de kA y de la inversa · `det-producto-inversa-2bach`
5. Menor complementario y adjunto · `menores-adjuntos-2bach`
6. Desarrollo por los adjuntos de una línea · `desarrollo-adjuntos-2bach`
7. Determinantes triangulares y de orden superior · `det-orden-superior-2bach`
8. Determinantes con parámetros y ecuaciones · `det-parametros-2bach`
9. La matriz adjunta · `matriz-adjunta-2bach`
10. Inversa por determinantes · `inversa-determinantes-2bach`
11. Rango por menores · `rango-menores-2bach`
12. Rango según un parámetro · `rango-parametro-2bach`

</details>

[Volver a los temas](#temas)

<a id="t3"></a>

## 3. Sistemas de ecuaciones lineales

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Clasificación** | Superpón planos con sus filas. | La intersección describe las soluciones. |
| 3–4 | **Gauss** | Anula una columna con pivotes. | La operación alcanza también el término independiente. |
| 5–7 | **Compatibilidad** | Compara pivotes a ambos lados de la divisoria. | El rango decide existencia y la invertibilidad permite Cramer. |
| 8–9 | **Discusión** | Detén el barrido cuando desaparezca un pivote. | Se abren ramas para valores excepcionales. |
| 10 | **Homogéneos** | Recorre el espacio nulo. | El origen siempre pertenece. |
| 11–12 | **Modelización** | Reconstruye flujos en tres nudos. | El balance cierra incluso en la ecuación redundante. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Sistemas lineales: tipos y significado geométrico · `sistemas-clasificacion-2bach`
2. Expresión matricial, equivalentes y homogéneos · `sistema-matricial-2bach`
3. Método de Gauss: eliminaciones sucesivas · `gauss-eliminacion-2bach`
4. Gauss con la matriz ampliada · `gauss-ampliada-2bach`
5. Resolver con la matriz inversa · `sistema-inversa-2bach`
6. Teorema de Rouché–Frobenius · `rouche-frobenius-2bach`
7. Regla de Cramer · `regla-cramer-2bach`
8. Discutir un sistema con un parámetro · `sistemas-parametro-1-2bach`
9. Discusión completa y resolución según el parámetro · `sistemas-parametro-2-2bach`
10. Sistemas homogéneos · `sistemas-homogeneos-2bach`
11. Problemas con sistemas (I): billetes, cifras y edades · `problemas-sistemas-1-2bach`
12. Problemas con sistemas (II): mezclas e inversiones · `problemas-sistemas-2-2bach`

</details>

[Volver a los temas](#temas)

<a id="t4"></a>

## 4. Vectores en el espacio

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–3 | **Base espacial** | Arma un trípode de vectores. | Al quedar coplanarios se pierde una dimensión. |
| 4–6 | **Producto escalar** | Proyecta un cable sobre tres ejes. | Las componentes recomponen su longitud por Pitágoras. |
| 7–8 | **Producto vectorial** | Intercambia lados de un paralelogramo. | Se invierte la normal conservando su módulo. |
| 9–10 | **Producto mixto** | Inclina un prisma sin mover base ni altura. | El volumen se conserva y el tetraedro ocupa un sexto. |
| 11–12 | **Síntesis** | Construye una normal con tres puntos. | Dos productos escalares nulos la verifican. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Puntos y vectores en el espacio · `puntos-vectores-espacio-2bach`
2. Operaciones con vectores y combinaciones lineales · `operaciones-vectores-espacio-2bach`
3. Dependencia lineal, bases y coordenadas · `dependencia-base-espacio-2bach`
4. Producto escalar: definición y expresión analítica · `producto-escalar-espacio-2bach`
5. Ángulo entre vectores y cosenos directores · `angulos-cosenos-2bach`
6. Proyección, vector unitario y perpendiculares · `proyeccion-ortogonalidad-2bach`
7. Producto vectorial: definición y cálculo · `producto-vectorial-2bach`
8. Áreas y vector perpendicular a un plano · `aplicaciones-producto-vectorial-2bach`
9. Producto mixto · `producto-mixto-2bach`
10. Volumen de un paralelepípedo y de un tetraedro · `volumen-paralelepipedo-tetraedro-2bach`
11. Problemas con vectores: puntos y paralelogramos · `problemas-vectores-1-2bach`
12. Problemas con vectores: áreas, volúmenes y perpendicularidad · `problemas-vectores-2-2bach`

</details>

[Volver a los temas](#temas)

<a id="t5"></a>

## 5. Rectas y planos en el espacio

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Recta** | Haz correr una cuenta por un hilo. | Las coordenadas comparten parámetro incluso con componente nula. |
| 3–5 | **Plano** | Tensa una lámina entre tres anclajes. | La normal es ortogonal a dos direcciones independientes. |
| 6–7 | **Intersecciones** | Gira un tercer plano sobre los anteriores. | Se distinguen punto, recta, plano y vacío. |
| 8–9 | **Rectas alabeadas** | Gira la cámara alrededor del cruce aparente. | La profundidad revela el falso encuentro. |
| 10–12 | **Haz** | Abre páginas alrededor de una bisagra. | Una condición adicional selecciona el plano adecuado. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. La recta en el espacio: ecuación vectorial y paramétricas · `recta-vectorial-parametricas-2bach`
2. Ecuación continua e implícitas de la recta · `recta-continua-implicitas-2bach`
3. El plano: ecuación vectorial y paramétricas · `plano-vectorial-parametricas-2bach`
4. Ecuación general del plano y vector normal · `plano-general-normal-2bach`
5. Plano por tres puntos y puntos coplanarios · `plano-tres-puntos-coplanarios-2bach`
6. Posición relativa de dos planos · `dos-planos-posicion-2bach`
7. Posición relativa de tres planos · `tres-planos-posicion-2bach`
8. Posición relativa de una recta y un plano · `recta-plano-posicion-2bach`
9. Posición relativa de dos rectas · `dos-rectas-posicion-2bach`
10. Haces de planos · `haces-planos-2bach`
11. Problemas: construir rectas y planos · `problemas-rectas-planos-1-2bach`
12. Problemas: intersecciones y paralelismo · `problemas-rectas-planos-2-2bach`

</details>

[Volver a los temas](#temas)

<a id="t6"></a>

## 6. Geometría métrica en el espacio

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Ángulos** | Alinea normales y directores. | Se distingue el ángulo con el plano de su complementario. |
| 3–4 | **Proyección** | Arroja sombras ortogonales. | Una recta normal se reduce a un punto. |
| 5–6 | **Simetría** | Pliega el espacio en un espejo. | El pie queda a mitad de camino. |
| 7–9 | **Distancia mínima** | Tensa un cable entre punto y soporte. | El mínimo es perpendicular al soporte. |
| 10–12 | **Perpendicular común** | Mueve dos anillas en rectas cruzadas. | El tramo mínimo es ortogonal a ambas. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Ángulo entre dos rectas y entre recta y plano · `angulo-rectas-recta-plano-2bach`
2. Ángulo entre planos, paralelismo y perpendicularidad · `angulo-planos-perpendicularidad-2bach`
3. Proyección ortogonal de un punto sobre un plano y sobre una recta · `proyeccion-punto-2bach`
4. Proyección ortogonal de una recta sobre un plano · `proyeccion-recta-plano-2bach`
5. Simétrico de un punto respecto de otro punto y de un plano · `simetrico-punto-plano-2bach`
6. Simétrico de un punto respecto de una recta · `simetrico-recta-2bach`
7. Distancia entre dos puntos y de un punto a un plano · `distancia-punto-plano-2bach`
8. Distancia de un punto a una recta · `distancia-punto-recta-2bach`
9. Distancia entre planos y entre recta y plano · `distancia-planos-recta-plano-2bach`
10. Distancia entre dos rectas · `distancia-rectas-2bach`
11. Problemas métricos: planos a distancia dada y puntos · `problemas-metricos-1-2bach`
12. Problemas métricos: áreas, volúmenes y proyecciones · `problemas-metricos-2-2bach`

</details>

[Volver a los temas](#temas)

<a id="t7"></a>

## 7. Límites y continuidad

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Definición** | Impón una banda de salida y encierra entradas. | El entorno perforado se proyecta dentro. |
| 3–4 | **Infinito** | Alterna acercamiento a un polo y viaje al horizonte. | Se separan entrada y salida ilimitadas. |
| 5–6 | **Indeterminación** | Extrae factores dominantes. | Queda visible el cociente residual. |
| 7–8 | **Potencias** | Transforma base y exponente mediante logaritmo. | Un producto decide el límite de la potencia positiva. |
| 9–10 | **Discontinuidad** | Ensaya puentes entre ramas. | Los laterales deciden si basta recolocar un punto. |
| 11–12 | **Bolzano** | Descarta mitades con signos controlados. | Se mantiene un cambio de signo y se comprueba continuidad. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Idea y definición de límite. Límites laterales · `limite-definicion-2bach`
2. Operaciones con límites y límites sencillos · `limites-operaciones-2bach`
3. Límites infinitos en un punto y asíntotas verticales · `limites-infinitos-punto-2bach`
4. Límites en el infinito · `limites-infinito-2bach`
5. La indeterminación 0/0 · `indeterminacion-cero-cero-2bach`
6. Las indeterminaciones ∞/∞ y ∞ − ∞ · `indeterminacion-infinito-2bach`
7. La indeterminación 1^∞ y el número e · `indeterminacion-uno-infinito-2bach`
8. Otras indeterminaciones: 0·∞, 0⁰ e ∞⁰ · `otras-indeterminaciones-2bach`
9. Continuidad en un punto y en un intervalo · `continuidad-punto-2bach`
10. Tipos de discontinuidad · `discontinuidades-2bach`
11. Teoremas de las funciones continuas · `teoremas-continuas-2bach`
12. Problemas de límites y continuidad · `problemas-limites-continuidad-2bach`

</details>

[Volver a los temas](#temas)

<a id="t8"></a>

## 8. Derivadas

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Derivabilidad** | Comprime secantes a ambos lados. | El valor común finito determina la derivada. |
| 3–4 | **Cadena** | Encaja dos lupas locales. | Los factores de escala se multiplican en el punto correcto. |
| 5–6 | **Derivación implícita** | Recorre una curva cerrada. | Las tangentes verticales impiden expresar una pendiente finita. |
| 7 | **Normal** | Articula una escuadra sobre el contacto. | La normal permanece perpendicular. |
| 8 | **Valor medio** | Desliza la secante en paralelo hasta ser tangente. | El contacto interior cumple la igualdad de pendientes. |
| 9 | **L’Hôpital** | Compara cocientes de funciones y de derivadas. | Se comprueban hipótesis antes de revelar los límites. |
| 10 | **Extremos** | Corta el dominio por puntos críticos. | El signo de la derivada distingue valles y cumbres. |
| 11 | **Inflexión** | Invierte la curvatura de una pista. | Se exige cambio de concavidad. |
| 12 | **Optimización** | Inscribe un rectángulo bajo una curva. | Se contrastan candidatos interiores y frontera. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Derivada de una función en un punto · `derivada-definicion-2bach`
2. Derivadas laterales y derivabilidad · `derivabilidad-2bach`
3. Reglas de derivación: suma, producto y cociente · `reglas-derivacion-2bach`
4. Regla de la cadena · `regla-cadena-2bach`
5. Derivadas de funciones trigonométricas e inversas · `derivadas-trig-inversas-2bach`
6. Derivación logarítmica e implícita · `derivacion-logaritmica-implicita-2bach`
7. Recta tangente y recta normal · `tangente-normal-2bach`
8. Teoremas de Rolle y del valor medio · `rolle-valor-medio-2bach`
9. Regla de L’Hôpital · `lhopital-2bach`
10. Crecimiento y extremos relativos · `crecimiento-extremos-2bach`
11. Curvatura y puntos de inflexión · `curvatura-inflexion-2bach`
12. Problemas de optimización · `optimizacion-2bach`

</details>

[Volver a los temas](#temas)

<a id="t9"></a>

## 9. Representación de funciones

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–3 | **Estudio previo** | Coloca cortes, simetrías y asíntotas. | La estructura restringe los tramos posibles. |
| 4–6 | **Forma** | Encaja tiras de signo de ambas derivadas. | Se distinguen descenso y concavidad. |
| 7–8 | **Polinomios y racionales** | Vincula factores a raíces y polos. | La multiplicidad decide cruce o rebote en raíces. |
| 9–10 | **Radicales y logaritmos** | Recorta entradas inválidas. | Se distinguen bordes incluidos y excluidos. |
| 11–12 | **Trigonométricas** | Reconstruye una onda con un ciclo. | La réplica predice cortes y extremos ocultos. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Dominio, puntos de corte y signo · `dominio-cortes-signo-2bach`
2. Simetrías y periodicidad · `simetrias-periodicidad-2bach`
3. Asíntotas y ramas del infinito · `asintotas-2bach`
4. Monotonía y extremos relativos · `monotonia-extremos-2bach`
5. Curvatura y puntos de inflexión · `curvatura-inflexion-rep-2bach`
6. Esquema para representar una función · `esquema-estudio-2bach`
7. Funciones polinómicas · `funciones-polinomicas-2bach`
8. Funciones racionales · `funciones-racionales-2bach`
9. Radicales, valores absolutos y funciones a trozos · `funciones-radicales-valor-absoluto-2bach`
10. Funciones exponenciales y logarítmicas · `funciones-exponenciales-logaritmicas-2bach`
11. Funciones trigonométricas · `funciones-trigonometricas-2bach`
12. Interpretar la gráfica de una función y de sus derivadas · `interpretar-graficas-2bach`

</details>

[Volver a los temas](#temas)

<a id="t10"></a>

## 10. Integrales

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Primitivas** | Traslada una familia hasta pasar por el dato inicial. | Solo una curva satisface la condición. |
| 3–5 | **Inmediatas** | Empareja perfiles con sus pendientes. | Derivar recupera el integrando. |
| 6 | **Sustitución** | Reetiqueta la variable y ajusta anchos. | El diferencial acompaña al cambio. |
| 7 | **Partes** | Divide un rectángulo mediante una curva creciente. | Dos áreas complementarias explican el término de borde. |
| 8 | **Racionales** | Recompón una fracción con bloques simples. | Los coeficientes reconstruyen el numerador. |
| 9 | **Riemann** | Refina columnas sobre una curva. | Las sumas convergen en el ejemplo continuo. |
| 10–11 | **Teorema fundamental y Barrow** | Mueve el extremo de acumulación. | La pendiente sigue al integrando y la diferencia de primitivas da el saldo. |
| 12 | **Volumen** | Haz girar una región y apila arandelas. | Cada sección descuenta el hueco interior. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Primitiva e integral indefinida · `primitiva-integral-indefinida-2bach`
2. Propiedades y condición inicial · `propiedades-condicion-inicial-2bach`
3. Integrales inmediatas: constantes, potencias y 1/x · `integrales-inmediatas-potencias-2bach`
4. Exponenciales, trigonométricas e inversas · `integrales-exponenciales-trigonometricas-2bach`
5. Integrales casi inmediatas · `integrales-cadena-2bach`
6. Integración por cambio de variable · `cambio-de-variable-2bach`
7. Integración por partes · `integracion-por-partes-2bach`
8. Integrales de funciones racionales · `integrales-racionales-2bach`
9. Área bajo una curva y sumas de Riemann · `area-bajo-curva-riemann-2bach`
10. Integral definida y teorema fundamental · `integral-definida-tfc-2bach`
11. Regla de Barrow · `regla-de-barrow-2bach`
12. Áreas entre curvas y volúmenes de revolución · `areas-y-volumenes-2bach`

</details>

[Volver a los temas](#temas)

<a id="t11"></a>

## 11. Probabilidad y combinatoria

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Álgebra de sucesos** | Intercambia filtros y complementos. | Las leyes de De Morgan conservan la selección. |
| 3–4 | **Axiomas** | Reparte masa en regiones disjuntas. | El total cierra en uno. |
| 5–6 | **Condicionada** | Reescala una fila de la tabla. | Se recuperan las ramas del árbol. |
| 7–8 | **Total y Bayes** | Invierte el árbol desde una observación. | Se conservan las masas conjuntas. |
| 9–10 | **Combinatoria** | Pliega órdenes equivalentes. | Solo quedan subconjuntos distintos. |
| 11–12 | **Binomio** | Recoge caminos con igual número de éxitos. | El coeficiente cuenta las rutas compatibles. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Experimentos aleatorios y sucesos · `experimentos-sucesos-2bach`
2. Álgebra de sucesos · `algebra-de-sucesos-2bach`
3. Asignación de probabilidades · `asignacion-probabilidades-2bach`
4. Axiomas de Kolmogorov y propiedades · `axiomas-kolmogorov-2bach`
5. Probabilidad condicionada e independencia · `condicionada-independencia-2bach`
6. Diagramas de árbol y tablas de contingencia · `arboles-tablas-2bach`
7. Teorema de la probabilidad total · `probabilidad-total-2bach`
8. Teorema de Bayes · `teorema-de-bayes-2bach`
9. Combinatoria: contar sin listar · `combinatoria-conteo-2bach`
10. Combinaciones y números combinatorios · `combinaciones-numeros-combinatorios-2bach`
11. Binomio de Newton · `binomio-de-newton-2bach`
12. Combinatoria aplicada a la probabilidad · `combinatoria-probabilidad-2bach`

</details>

[Volver a los temas](#temas)

<a id="t12"></a>

## 12. Distribuciones de probabilidad

| Lección | Concepto | Qué hace el alumno | Qué debe mostrar la escena |
| --- | --- | --- | --- |
| 1–2 | **Momentos** | Desplaza masas manteniendo el centro. | El segundo momento central registra dispersión. |
| 3–4 | **Binomial** | Apila ensayos independientes de igual probabilidad. | El pico se desplaza al variar el sesgo. |
| 5 | **Chebychev** | Abre una ventana de varias desviaciones. | La masa exterior respeta la cota. |
| 6–8 | **Normal** | Centra y reescala una campana. | El área sombreada permanece. |
| 9–10 | **Corrección de continuidad** | Alinea un recinto con las barras. | Las fronteras se desplazan media unidad. |
| 11–12 | **Intervalos** | Repite estimaciones de media y proporción. | Se distingue cobertura de una serie y anchura individual. |

<details>
<summary>Lecciones del tema y referencias locales</summary>

1. Variable aleatoria y distribución de probabilidad · `variable-aleatoria-discreta-2bach`
2. Media, varianza y desviación típica · `media-varianza-2bach`
3. Distribución binomial · `distribucion-binomial-2bach`
4. Media y desviación típica de la binomial · `parametros-binomial-2bach`
5. Desigualdad de Chebychev · `desigualdad-chebychev-2bach`
6. Variables continuas y función de densidad · `variables-continuas-densidad-2bach`
7. La distribución normal · `distribucion-normal-2bach`
8. Tipificación y tabla de la N(0, 1) · `tipificacion-tabla-normal-2bach`
9. Problemas con la normal · `problemas-normal-2bach`
10. Aproximación de la binomial a la normal · `binomial-a-normal-2bach`
11. Intervalos de confianza para una proporción · `intervalo-confianza-proporcion-2bach`
12. Intervalo de confianza para la media · `intervalo-confianza-media-2bach`

</details>

[Volver a los temas](#temas)

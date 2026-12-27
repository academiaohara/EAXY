# Métodos Numéricos (1.º) — temario y decisiones

**Estado (26-12-2026): en la plataforma, pendiente de que el usuario lo revise.** 6 temas, 41 lecciones y 79 ejercicios resueltos; sin test. Lo que sigue es el plan con el que se produjo.

**Decisiones del usuario (27-12-2026):** añadidas las lecciones de sistemas no lineales (2.9), Fourier discreto (4.9) y ajuste continuo con Legendre (4.10), con 6 ejercicios. Runge-Kutta para sistemas ya estaba en la 6.5.

**Ampliación (27-12-2026):** todo lo que este documento da como «fuera» (salvo el laboratorio) tiene ya lección y ejercicio: 10 lecciones (num1-06/07, num3-09/10, num4-11, num5-08/09, num6-06/07/08) y 10 ejercicios. Contenido general, no sacado de exámenes ni apuntes; pendiente de revisión. Datos en `notebook/uni-extra/num.tsx` y `ej-num.ts`; plantilla en `LeccionDatos.tsx`.

Slug propuesto: `metodos-numericos`. Prefijo de claves: `num<tema>-<lección>` (`num1-01`…); carpeta `uni-num/`. No choca
con ningún prefijo actual del registro.

Fuente: carpeta local «Métodos numéricos» (fuera de git): exámenes de 2017 a 2023, varios con solución, y apuntes
manuscritos de varios alumnos (casi todo escaneado, sin texto extraíble). Las cinco fotos no son exámenes: son una
chuleta de los seis temas, la misma que trae `wuolah-free-METODOS-NUMERICOS.pdf`.

## Qué se pregunta en el examen

**Se examina a mano y con calculadora. No se programa.** De los 14 exámenes, solo uno (mayo de 2021) enseña código: una
línea de MATLAB (dos instrucciones) con su resultado, para explicar por qué sale mal. No se pide escribir código en ninguno.

**Revisados: 14 exámenes distintos, todos legibles.** Hay copias repetidas del final de mayo de 2022 y del extraordinario
de enero de 2020.

- 5 completos: junio 2019, enero 2020, mayo 2021, mayo 2022 y mayo 2023.
- 5 de la primera parte (Temas 1 a 3): noviembre 2017 y 2018, dos de marzo de 2020 y marzo 2021.
- 4 de la segunda parte (Temas 4 a 6): diciembre 2017 y 2018, mayo 2019 y mayo 2022. Este último comparte preguntas con
  el final del mismo día, así que las frecuencias de los Temas 4 a 6 cuentan esas preguntas dos veces.

**Formato.** De 3 a 6 problemas con apartados, sobre 10 puntos. Los finales de 2021, 2022 y 2023 llevan un problema por
tema y el mismo reparto:

| Tema | 1 Error | 2 Ecuaciones | 3 Sistemas | 4 Interpolación y ajuste | 5 Derivar e integrar | 6 EDO |
| --- | --- | --- | --- | --- | --- | --- |
| Puntos | 1 | 2 | 2 | 2 | 1,5 | 1,5 |

- **Tiempo:** solo consta en un parcial (dos horas). En los demás no aparece.
- **Calculadora:** los finales de 2022 y 2023 la dan por supuesta. Los apuntes de un grupo dicen «examen sin
  calculadora», así que hay que saber dejar el resultado en fracciones.
- **Prácticas:** esos mismos apuntes dicen que los exámenes son el 60 % de la nota y que la parte de prácticas se guarda
  aparte. En la carpeta no hay ningún enunciado de prácticas.
- **Qué se valora:** «las respuestas sin justificar no se puntúan». Comprobar las hipótesis del teorema es parte del
  ejercicio, no teoría aparte.

### Frecuencia por tipo de pregunta

Temas 1 a 3, sobre los 10 exámenes que los incluyen; Temas 4 a 6, sobre los 9 que los incluyen.

| Tipo de pregunta | Frecuencia | Tema |
| --- | --- | --- |
| Errores: cotas, aritmética de k dígitos, cancelación | 8 de 10 | 1 |
| Demostrar cuántas raíces hay y separarlas (Bolzano y Rolle) | 6 de 10 | 2 |
| Punto fijo: construir g, comprobar la convergencia global, cuántas iteraciones | 6 de 10 | 2 |
| Bisección: iterar o predecir el número de iteraciones | 5 de 10 | 2 |
| Newton: una o varias iteraciones, interpretación, convergencia | 5 de 10 | 2 |
| Secante o *regula falsi* | 2 de 10 | 2 |
| Newton o punto fijo para sistemas no lineales | 2 de 10 (los de 2017 y 2018) | 2 |
| Gauss, LU o PA = LU | 7 de 10 | 3 |
| Jacobi o Gauss-Seidel: iterar y estudiar la convergencia | 7 de 10 | 3 |
| Cholesky: cuándo existe (a menudo con un parámetro) y cálculo | 4 de 10 | 3 |
| Número de condición, residuo y cota del error relativo | 3 de 10 | 3 |
| **Mínimos cuadrados** (ecuaciones normales con funciones cualesquiera) | **8 de 9** | 4 |
| Polinomio interpolador (Lagrange o Newton) | 5 de 9 | 4 |
| Cota del error de interpolación | 5 de 9 | 4 |
| Interpolación lineal a trozos | 3 de 9 | 4 |
| Chebyshev; *spline* cúbico | 1 de 9 cada uno | 4 |
| Ajuste continuo (Legendre) o Fourier discreto | 2 de 9 (2017 y 2018) | 4 |
| Integrar con una fórmula compuesta, o deducirla | 6 de 9 | 5 |
| Cota del error de la integral o cuántos intervalos hacen falta | 5 de 9 | 5 |
| Hallar los pesos de una fórmula y su grado de precisión | 4 de 9 | 5 |
| Derivar con datos o deducir la fórmula de derivación | 4 de 9 | 5 |
| **Euler con 2 pasos** | **7 de 9** | 6 |
| Comprobar que una función resuelve el problema de valor inicial | 5 de 9 | 6 |
| Heun u otro Runge-Kutta de dos etapas | 4 de 9 | 6 |
| Estimar el error o los pasos a partir del orden del método | 4 de 9 | 6 |
| Sistema o ecuación de orden superior | 2 de 9 (2017 y 2018) | 6 |

Los exámenes de 2017 y 2018 son de otro grupo, con otro programa: de ahí salen casi solos sistemas no lineales, Fourier,
Legendre, cuadratura gaussiana, Runge-Kutta para sistemas, *spline* cúbico, *regula falsi*, Horner y pivote escalado. Los más recientes no los preguntan.

## ¿Tiene test?

`theoryExam: "ninguna"`. Ningún examen trae preguntas tipo test. Las pocas preguntas de teoría (definir cero doble, enunciar
Gauss, interpretar Newton) son apartados sueltos de un problema: se cubren en las lecciones y como ejercicios resueltos.

## Temas propuestos

Se mantienen los **seis temas** de los apuntes, porque el examen lleva un problema por tema. Cambian el orden interno y el
peso: menos teoremas y más «qué escribir para justificar». En total, 41 lecciones.

### Tema 1. Errores y aritmética finita (5 lecciones; prioridad alta, aunque vale 1 punto)

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| 1. Error absoluto y relativo | Calcularlos y acotarlos a partir de un dato redondeado | «Aproximaciones obtenidas por redondeo» |
| 2. Error de una operación | Acotar el error de una suma, un producto y un cociente | Cota del error de a/b |
| 3. Coma flotante y redondeo | Escribir en notación normalizada; qué números se redondean al mismo | Intervalo de números que coinciden con uno dado |
| 4. Operar con k dígitos | Rellenar la tabla operación, exacto, redondeado y error relativo | Mayo 2023; punto medio que se sale del intervalo |
| 5. Cancelación | Detectarla y evitarla: conjugado, x₁x₂ = c/a o Taylor | x² + 10¹⁶x + 1 = 0; raíz cúbica de A + 1 menos la de A |

Fuera: formato IEEE en detalle, desbordamiento y Horner como lección (un ejercicio resuelto basta).

### Tema 2. Ecuaciones no lineales (8 lecciones; prioridad alta)

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| 1. Cuántas raíces hay | Justificar existencia con Bolzano y «como mucho una» con f′ | «Demuestra que tiene una única solución» |
| 2. Bisección | Iterar con tabla y predecir n con (b − a)/2ⁿ | «¿Cuántas iteraciones garantizan un error menor que…?» |
| 3. Punto fijo: iterar | Pasar de f(x) = 0 a x = g(x) e iterar hasta el criterio de parada | «Itera hasta que la diferencia sea menor que 0,01» |
| 4. Convergencia global | Comprobar g([a, b]) ⊂ [a, b] y \|g′\| ≤ L < 1; elegir una g que valga | «Construye una g que converja para toda semilla» |
| 5. Cuántas iteraciones | Usar Lⁿ/(1 − L)·\|x₁ − x₀\| | Mayo 2022, marzo 2020 |
| 6. Newton | Iterar, explicar la tangente y parar por error relativo | «Dos iteraciones con x₀ = 1» |
| 7. Convergencia local y orden | Decidir con g′(c); por qué Newton es de orden 2 | «¿Cuál es el orden de convergencia?» |
| 8. Secante y *regula falsi* (media) | Una iteración con cada una y en qué se diferencian | Secante con semilla de bisección |

Fuera: Newton y punto fijo en dos variables (ver decisiones pendientes).

### Tema 3. Sistemas de ecuaciones lineales (8 lecciones; prioridad alta)

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| 1. Factorización LU | Saber si existe (menores principales) y guardar los multiplicadores en L | «Comprueba que admite LU y calcúlala» |
| 2. Pivote parcial: PA = LU | Permutar filas y llevar a la vez P y L | Noviembre 2018, marzo 2021 y mayo 2022 |
| 3. Resolver con LU | Ly = Pb y Ux = y | Mayo 2021 |
| 4. Cholesky | Simétrica y definida positiva, también con parámetro; calcular L por columnas | «¿Para qué valores de a…?» |
| 5. Normas y número de condición | Norma 1 (columnas), norma ∞ (filas) y cond(A) | Dada A⁻¹, hallar cond(A) |
| 6. Residuo y perturbaciones | Encerrar el error relativo en un intervalo; perturbación máxima de b | Mayo 2022 y 2023 |
| 7. Jacobi y Gauss-Seidel | Despejar, escribir B y c, e iterar | «Una iteración desde el vector nulo» |
| 8. ¿Converge? | Seguir el orden: diagonal dominante, norma de B, radio espectral; casos simétrico y tridiagonal | La más repetida del tema (6 de 10): «Estudia la convergencia», también con parámetro |

Fuera: recuento de operaciones y norma 2 (solo mención). El pivote escalado, un ejercicio resuelto. Tampoco entra la
matriz de una convolución (un problema de 1 punto en un parcial de marzo de 2020).

### Tema 4. Interpolación y ajuste (8 lecciones; prioridad alta)

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| 1. Base de Lagrange | Escribir ℓ₀, ℓ₁, ℓ₂ y el polinomio | «Obtén la base y p₂» |
| 2. Diferencias divididas | Rellenar el triángulo y añadir un nodo | Forma de Newton |
| 3. Cota del error | Acotar en un punto y en todo el intervalo (nodos equiespaciados) | «Sin calcular cos(π/12), acota el error» |
| 4. Lineal a trozos | Evaluar en el tramo correcto y usar M₂h²/8 | Enero 2020, mayo 2022 |
| 5. Mínimos cuadrados | Montar X, plantear XᵀXa = Xᵀy y resolver | Recta o parábola |
| 6. Ajustar con cualquier función | A + B sen x, a(2 − cosh x), ½gt²: una columna por función | El caso más frecuente |
| 7. Linealizar | Plantear el sistema no lineal (derivadas de la suma de cuadrados = 0); tomar logaritmos o invertir, ajustar la recta y deshacer el cambio | y = axe⁻ᵇˣ (mayo 2023, los dos apartados), y = a/(x + b) |
| 8. Nodos de Chebyshev (baja) | Llevar los nodos a [a, b] y acotar | Mayo 2019 |

Fuera: Fourier discreto y ajuste continuo con Legendre. *Spline* cúbico: un ejercicio resuelto.

### Tema 5. Derivación e integración numérica (7 lecciones; prioridad alta)

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| 1. Derivar con datos | Progresiva, regresiva, centrada y derivada segunda | Tabla de valores → f′ y f″ |
| 2. Deducir la fórmula | Derivar el polinomio interpolador y comprobar con x² | Mayo 2022 y 2023 |
| 3. Punto medio, trapecio y Simpson | Aplicar cada regla y ver qué área calcula | «Simpson simple» |
| 4. Reglas compuestas | Coeficientes 1-2-…-1 y 1-4-2-…-1; no confundir m con n; deducir la compuesta sumando la simple | La más repetida del tema; deducirla, junio 2019 y mayo 2023 |
| 5. Error y número de intervalos | Acotar M₂ o M₄, despejar h y redondear n (par en Simpson) | «¿Cuántos intervalos…?» |
| 6. Pesos y grado de precisión | Imponer exactitud en 1, x, x²… y probar la siguiente potencia | Newton-Cotes de 4 nodos |
| 7. Cambiar de intervalo; Gauss con 2 nodos (media) | Pasar una fórmula de [−1, 1] a [a, b] | Mayo 2022, diciembre 2017 |

Fuera: extrapolación de Richardson y fórmulas de Gauss de más de dos nodos.

### Tema 6. Ecuaciones diferenciales (5 lecciones; prioridad alta, salvo la 5)

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| 1. Problema de valor inicial | Comprobar una solución y hallar la constante | «Comprueba que y(t) = … es solución» |
| 2. Euler | Tabla t, y, f(t, y) con dos pasos | 7 de 9 exámenes |
| 3. Heun | Predecir con Euler y corregir con la media de pendientes; variante del punto medio | «Explica Heun con h = 0,2» |
| 4. Error y número de pasos | Euler: error entre 10 si h entre 10; Heun: entre 100; estimar con el de mayor orden | «¿Cuántos pasos para 10⁻³?» |
| 5. Sistemas y orden superior (baja) | Pasar y″ o y‴ a un sistema y dar un paso | Diciembre 2017 y 2018 |

Fuera: problemas de contorno, Euler implícito y Runge-Kutta de orden 4. Solo salen en los apuntes de un grupo.

## Solape con Cálculo y Álgebra

Regla: no se vuelve a explicar; la primera hoja recuerda la fórmula en una línea y el texto cita la lección. Hoy las
lecciones no llevan enlaces a otras asignaturas: basta con nombrarla («Cálculo; Tema 1»), y un enlace real sería una
mejora general, no parte de esta asignatura.

| Aquí | Ya está en | Qué se hace |
| --- | --- | --- |
| 2.1 Bolzano y Rolle | `cal1-06`, `cal1-09` | Solo cómo se redacta la justificación |
| 1.5 y 5.1 Taylor | `cal1-10` | Se usa el resto de Lagrange ya conocido |
| 2.3 iterar x = g(x) | `cal3-02` (recurrentes) | Se añade la telaraña y la cota |
| 5.3 áreas | `cal2-05` (Riemann) | Se parte de los rectángulos y se pasa a trapecio y Simpson |
| 4.5 minimizar el error | `cal4-08` | Se cita; no se deriva cada vez |
| 3.1 Gauss | `alg2-04`, `alg2-05` | Se supone sabido; lo nuevo es guardar L y P |
| 3.4 definida positiva | `alg6-03` | Se cita el criterio de los menores |
| 3.8 radio espectral | `alg5-02` | Se citan los valores propios |
| 4.5 ecuaciones normales | `alg6-07` (proyección) | Un dibujo: ajustar es proyectar |
| 6.5 sistemas de EDO | `alg5-07` | Allí solución exacta; aquí, un paso numérico |

## Cómo se diseña en la web

- **Lección:** como en Cálculo y Álgebra: 3 hojas de teoría, «Cómo se calcula» en letras y sin números, y reto solo si
  manipular el dibujo ayuda. Los problemas numéricos van a los ejercicios.
- **Formato «tabla de iteraciones»: sí, es la forma natural de casi todo el examen.** En los ejercicios **ya existe**:
  `ejercicios/table-walk.tsx` rellena una tabla casilla a casilla con su cuenta al lado, y `traza(…)` de
  `ejercicios/uni-inf/PythonEjercicios.tsx` es un ejemplo. Sirve para bisección, punto fijo, Newton, Jacobi, diferencias
  divididas, Euler y Heun.
- **Formato de código: no.** Para la pregunta suelta de MATLAB basta `Programa` y `Salida` (`uni-inf/programa.tsx`), que
  dibujan líneas de código; resaltan palabras de Python, no de MATLAB, lo que no afecta a esa línea. Si se añadieran
  prácticas, habría que ampliar el resaltado (`function`, `end`) y hacer trazas propias.
- **Ejercicios resueltos:** el peso de la asignatura. Un paso inicial «Qué hay que comprobar» con la justificación que da
  puntos. Dudas del tutor en cada paso, como en las demás asignaturas.
- **Sin test ni simulacro de test.** Sí conviene poder practicar un examen completo (6 problemas, uno por tema), aunque
  solo sea agrupando los ejercicios por convocatoria.
- **Decimales:** decidir por ejercicio cuántos se guardan y mostrarlo siempre; muchos errores de examen vienen de
  redondear antes de tiempo. «=» solo si es exacto.

### Piezas que se reutilizan (comprobadas)

- `uni-calc/grafica.tsx`: `Grafica`, `Curva`, `Recta`, `Segmento`, `Punto`, `BandaX`, `AreaEntre`, `Rectangulos`, `Terminos`,
  `ArrastreX`, `ArrastreY` y `polinomio`. Con ellas salen bisección, tangentes, secantes, telaraña, interpolación, trapecios y
  la poligonal de Euler. No hay nada hecho de estos métodos: hay que componer las figuras.
- `uni-alg/matriz.tsx`: `MatrizSvg`, `FlechaPaso`, `MesaFilas` (operar filas con botones) y `Regla` (parámetro).
- `uni-alg/hojas.tsx`: `Leccion`, armazón de hojas y reto.
- `uni-inf/dibujo.tsx`: `Tabla`, para la tabla dentro de una lección, con casillas pulsables.
- `ejercicios/statement-table.tsx`: tablas de datos del enunciado.

### Piezas por crear, en `uni-num/`

1. `metodos.ts`: las cuentas (bisección, punto fijo, Newton, secante, LU con pivote, Cholesky, Jacobi, diferencias divididas,
   mínimos cuadrados, cuadraturas, Euler, Heun). De ahí salen figuras, tablas y corrección de los retos.
2. `iterar.tsx`: gráfica con su tabla al lado; «Siguiente» añade un paso. Variantes: intervalo que se parte, telaraña, tangente
   y secante. Es la pieza principal.
3. `lu.tsx`: tres matrices, P, L y U, que cambian juntas al operar. Parte de `MesaFilas`, que solo muestra una y cuyo k es
   entero de −5 a 5: con pivote parcial los multiplicadores son fracciones (1/7, −1/2) y hay que ampliarla.
4. `areas.tsx`: trapecios y arcos de Simpson bajo la curva, con los coeficientes debajo de cada nodo.
5. `ajuste.tsx`: puntos, curva y residuos dibujados como segmentos.
6. `pasos.tsx`: pendientes de Euler y Heun paso a paso.

Retos que merecen la pena: elegir el subintervalo correcto en bisección; mover la semilla de Newton hasta que falle;
elegir una g cuya telaraña entre; intercambiar la fila del pivote; mover la curva hasta minimizar los residuos; colocar los
coeficientes 1-4-2-4-1; elegir la pendiente de cada paso de Euler. Sin reto: Tema 1 (salvo ordenar operaciones), número de
condición y linealizar. Pocos deslizadores: mejor botones de paso y puntos que se arrastran.

## Fuentes: cuál usar en cada tema

| Fuente | Qué es | Uso |
| --- | --- | --- |
| `wuolah-premium-3` a `8` (74 páginas) | Apuntes a mano, limpios, con muchos ejemplos resueltos | **Mejor base de los Temas 3 a 6** |
| `wuolah-free-2` (8 páginas útiles) | Mismo autor: punto fijo, Newton y secante | **Mejor base del Tema 2** (no trae bisección) |
| `Apuntes I` (30 páginas) | Resumen teórico de los seis temas, sin ejemplos | Índice, enunciados y Tema 1 |
| `Apuntes II` (19 páginas) | Temas 1, 4, 5 y 6, con preguntas teóricas respondidas | Justificaciones de los Temas 4 y 5 |
| `Apuntes.pdf` (144 páginas) | Clases de otro grupo, con exámenes de muchos años resueltos | Ejercicios; aritmética de k dígitos. Programa distinto |
| `wuolah-free-…-TEMAS-123` (31 páginas, con anuncios) | Libreta de clase | Refuerzo de los Temas 2 y 3 |
| `Resumen`, formulario, chuleta y fotos | Formularios | Contrastar notación |
| `Metodos-Libreta` (6 páginas útiles) | Solo el Tema 1 y el inicio del 2 | Cancelación |

Tres finales (2021 a 2023), el extraordinario de enero de 2020 y sus soluciones están en inglés, salvo una versión en
español del final de 2022: hay que redactarlos en español.

## Banco de ejercicios (aproximado)

Contando como un ejercicio los apartados que van juntos y quitando repetidos:

| Tema | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Ejercicios de los 14 exámenes | 9 | 13 | 18 | 12 | 12 | 8 |

Unos 70 en total, algunos fuera del temario propuesto. Traen solución oficial unos 40; el resto hay que resolverlo. Además,
`Apuntes.pdf` y los `wuolah-premium` tienen decenas de ejercicios resueltos (no contados uno a uno). El Tema 6 es el más corto:
conviene completarlo con esos y con propios.

## Errores de las fuentes que no hay que copiar (comprobados)

- **Mayo 2022, vaciado del depósito (y′ = −0,6·∛y, y(0) = 8): el dato del enunciado está mal.** Dice que Heun con dos pasos da
  y(1) ≈ 5,7267. Ese valor sale con h = 1, así que aproxima y(2) (exacto: 5,7243). Con h = 0,5 Heun da y(1) ≈ 6,8308 (exacto:
  6,8305) y Euler, 6,8154. El error estimado de Euler es 0,0154, no 1,0887 ni 0,0634, y bastan **31 pasos** para bajar de 10⁻³,
  no 2178 ni 127, que son las respuestas de las dos soluciones que circulan.
- **Mayo 2022, punto fijo con g(x) = e²ˣ/18:** una versión de la solución usa L = e²/9 ≈ 0,821 y obtiene 41 iteraciones. En
  [0, 1/2], g′(x) = e²ˣ/9 llega como mucho a e/9 ≈ 0,302: son **6 iteraciones** (n > 5,58). La otra versión lo hace bien.
- **Marzo 2020, cota de Newton para 2x³ + 2x − 1:** la solución olvida el 1/2 de la fórmula y afirma que el error es menor que
  0,0001, pero su cuenta da 0,00012. Con M₂/(2m₁) sale 0,000062. La respuesta a la pregunta (menor que 0,001) no cambia.
- **Formulario y `wuolah-premium-7`, error de derivación:** ponen h²/2 en la progresiva y regresiva, y h/6 en la centrada. Es al
  revés: (h/2)·|f″| y (h²/6)·|f‴|. `Apuntes I` los da bien.
- **Formulario, error de Simpson:** falta el exponente: es (b − a)⁵/2880, no (b − a)/2880.
- **`wuolah-premium-7`, y′ = e⁻ʸ, y(1) = 0:** calcula 8 pasos de Euler para un error de 5·10⁻⁴ en t = 3. Solo cambia el
  último paso. Con 8 pasos el error es 0,049; la regla del orden 1 (0,269 con 2 pasos)
  estima unos 1080, y al probarlo bastan entre 700 y 800.
- **`Apuntes I`, Tema 3:** la cota del error de un método iterativo aparece con el radio espectral; debe llevar una norma con
  ‖B‖ < 1.
- **`Apuntes II`, Tema 5:** «el grado de precisión es n + 2 como máximo». Con n + 1 nodos bien elegidos llega a 2n + 1 (Gauss con
  2 nodos: grado 3; con 3 nodos: grado 5).
- **`Apuntes II`, Tema 4:** a la cota M₃h³/(9√3) le pone también el rótulo n = 3; vale para tres nodos (n = 2). Con cuatro nodos
  equiespaciados es M₄h⁴/24.
- **`Resumen`:** «la mantisa es el número de cifras significativas». La mantisa son esas cifras, no cuántas hay.

## Criterios

- **Genérico:** sin universidad, ciudad, profesores ni grupos. En `source`, solo «Examen final», «Examen parcial» u «Hoja de
  problemas». Los PDF llevan nombres y correos: no se copian.
- **Notación única:** n = número de subintervalos, n + 1 nodos y h = (b − a)/n; en Simpson, n = 2m. Los exámenes mezclan
  n y m, y conviene avisarlo. Convergencia global de punto fijo con L; redondeo, no truncamiento.
- **Dibujos:** SVG técnico, estilo Máquinas Eléctricas, pocos elementos por paso.

## Orden de producción

1. **Tema 2**: el más gráfico; obliga a crear `metodos.ts` e `iterar.tsx`, que usan los demás.
2. **Tema 3**: `lu.tsx` y matrices.
3. **Tema 4**: base de los Temas 5 y 6.
4. **Tema 5**: `areas.tsx`.
5. **Tema 6**: `pasos.tsx`.
6. **Tema 1**: breve y casi sin piezas nuevas.

En el catálogo se conserva el orden 1 a 6.

## Decisiones pendientes del usuario

1. **¿Entran los contenidos que solo salen en 2017 y 2018** (sistemas no lineales, Fourier, Legendre, Runge-Kutta para sistemas)?
   Recomendación: solo Gauss con 2 nodos y la lección 6.5, con prioridad baja; el resto fuera hasta que alguien lo pida.
2. **¿Prácticas de ordenador (MATLAB)?** Pesan en la nota de al menos un grupo, pero no hay ningún enunciado. Recomendación: no
   hacerlas ahora; si se consiguen enunciados, un Tema 7 como el de hoja de cálculo de Informática.
3. **Ejercicio del depósito de mayo 2022:** recomendación, publicarlo con el dato corregido (6,8308).

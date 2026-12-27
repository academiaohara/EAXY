# Estadística (1.º) — temario y decisiones

**Estado (26-12-2026): en la plataforma, pendiente de que el usuario lo revise.** 7 temas, 45 lecciones, 91 ejercicios resueltos y test por tema con simulacro. Lo que sigue es el plan con el que se produjo.

**Decisiones del usuario (27-12-2026):** las dos preguntas de teoría escrita están en lista y tarjetas en los temas 3 y 6 (`content/university/theory-cards.ts`).

**Ampliación (27-12-2026):** todo lo que este documento da como «fuera» (salvo el laboratorio) tiene ya lección y ejercicio: 12 lecciones (est1-07, est2-05/06, est3-09, est4-07/08, est5-09/10, est6-08/09/10, est7-07) y 12 ejercicios. Contenido general, no sacado de exámenes ni apuntes; pendiente de revisión. Datos en `notebook/uni-extra/est.tsx` y `ej-est.ts`; plantilla en `LeccionDatos.tsx`.

Propuesta inicial del 25-12-2026.

- **Slug:** `estadistica`. **Claves de lección:** `est<N>-<k>` (`est1-01`…), libres en `notebook/registry.ts`.
  **Carpeta:** `notebook/uni-est/`, con `A01…` (Tema 1) a `G06…` (Tema 7).
- **Fuente:** carpeta local «Estadística» (fuera de git), 25 PDF: 8 de exámenes, 1 con los test del campus y 16 de apuntes.

## Qué se pregunta en el examen

### Convocatorias revisadas

Los 8 PDF de exámenes son **5 exámenes distintos** (el de mayo de 2024, en dos versiones):

| Examen | PDF | Formato |
| --- | --- | --- |
| Mayo 2022 | `Mayo-2022-resuelto` | Solo la solución manuscrita de un alumno: sin enunciado ni puntos, y falta el ejercicio 4 |
| Mayo 2024, en español | `Examen-Mayo-2024` | 5 ejercicios de 2 puntos. **Sin test** |
| Mayo 2024, en inglés | `mayo-2024` (enunciado), `mayo-2024-con-correcciones` (resuelto) | Los mismos 5 ejercicios (7,5 puntos) **más 10 preguntas de test (2,5 puntos)** |
| Junio 2024, en inglés | `junio-2024-con-correcciones` | 5 ejercicios (7,5) **más 10 de test (2,5)**, resuelto |
| Junio 2024, otros grupos | `Examen Estadística 2024` | Foto de una página: 9 preguntas de 0,5 a 2 puntos. **Sin test**, con dos preguntas de teoría |
| Mayo 2025 | `Examen-Mayo-2025` (enunciado), `examen-2025-mayo-resuelto` (alumno) | 5 ejercicios de 1,5 a 2,5 puntos. **Sin test** |

- **Duración:** no aparece en ninguno.
- En los dos con test, los apartados de los ejercicios suman 10 y pesan 7,5: 2 puntos de enunciado son 1,5 de la nota.
- Los exámenes de 5 ejercicios con enunciado avisan de que una respuesta sin justificar no puntúa y piden 4 decimales; α = 0,05 si no se dice otra.
- **No se usa ordenador, pero sí se leen salidas de R:** resumen (`mean sd IQR 0% 25%…`), Shapiro-Wilk, F de varianzas, t de una
  muestra y Wilcoxon. No se pide escribir código. Los apuntes de clase usan R y RCommander.
- **Se da formulario y valores sueltos, no tablas completas:** tipificación de la media (σ conocida y desconocida) y de la proporción;
  densidad y distribución de la exponencial y la Weibull (esta no siempre); binomial, Poisson, Eᵢⱼ, χ², C, R y R² ajustado. Los datos
  son del tipo P(t₂₁ < 1,7207) = 0,95, e **incluyen valores que no hacen falta** (t₂₂, por ejemplo): elegir el bueno es parte del
  ejercicio. No se da: intervalos ya despejados, tamaño muestral, cuartiles y atípicos, coeficiente de variación, media y varianza de
  las distribuciones, serie y paralelo. En la foto de junio de 2024 no se ve si había formulario.

### Frecuencias

Contando 5 exámenes (las dos versiones de mayo de 2024, como uno). El test se cuenta aparte.

| Qué piden | Frecuencia | Tema |
| --- | --- | --- |
| Calcular o comparar dispersiones: desviación, rango, RIC, coeficiente de variación | 5 de 5 (comparar dos muestras, 4 de 5) | 1 |
| Intervalo de confianza para la media (z si se conoce σ, t si no) | 5 de 5 | 4 |
| Decidir qué contraste toca, escribir H₀ y H₁ y concluir | 5 de 5 (con el p-valor dado, 4 de 5) | 5 |
| Comparar dos promedios: independientes o relacionadas, normales o no | 5 de 5 | 5 |
| Tamaño mínimo de muestra (media o proporción) | 4 de 5 | 4 |
| Leer un Shapiro-Wilk | 4 de 5 | 5 |
| Fiabilidad de un sistema: diagrama, serie y paralelo, un componente que falla o que se sabe que funciona | 4 de 5 (2 de los 10 puntos de ejercicios en los 3 que traen puntuación) | 7 |
| Tipo de variable, gráfico y medida adecuados | 3 de 5 | 1 |
| Diagrama de caja: dibujarlo, interpretarlo, atípicos | 3 de 5 | 1 |
| Probabilidad con la normal (una vez, suma de 64 variables con el TCL) | 3 de 5 | 3 |
| Exponencial: P(X ≤ a), entre dos valores, despejar el tiempo | 3 de 5, y 1 en el test | 3 |
| Correlación: test de Pearson, elegir variable en la matriz | 3 de 5 | 6 |
| R², predicción o residuos | 3 de 5 | 6 |
| De la exponencial a la Poisson (λ por el tiempo) | 2 de 5 | 3 |
| Binomial | 2 de 5 | 3 |
| Weibull: probabilidad, tasa de fallo o fiabilidad | 2 de 5, y 1 en el test | 3 y 7 |
| Tabla de contingencia: esperadas, χ², C y test de independencia | 2 de 5 (2 y 1,6 puntos) | 6 |
| Contraste de una proporción | 2 de 5 | 5 |
| Contraste hecho a mano, sin p-valor dado (z o t) | 1 de 5 (dos preguntas, 1,4 puntos) | 5 |
| Sucesos y probabilidad condicionada | 1 de 5, y probabilidad total en los dos test | 2 |
| Variable discreta con su tabla: E(X) y σ | 1 de 5 | 3 |
| Tabla de frecuencias que hay que completar | 1 de 5 | 1 |
| Teoría escrita: qué es la regresión, qué es la densidad | 1 de 5 (1,2 puntos) | 3 y 6 |

La cuenta de χ² puede quedarse corta: falta el ejercicio 4 de mayo de 2022. El de junio de 2024 de los otros grupos no lleva
fiabilidad ni salidas de R, y pesa más en probabilidad y en contrastes a mano: la web debe servir para los dos modelos.

## ¿Tiene test?

`theoryExam: "test"`. De los 6 modelos de examen, solo los **2 en inglés** llevan test (10 preguntas de 4 opciones, un
25 % de la nota). Aun así compensa: hay 105 preguntas del campus y 19 de examen distintas, y casi todas entrenan lo mismo que las
preguntas cortas del examen escrito (qué contraste toca, qué pasa con el intervalo, qué significa el p-valor). El peso principal va a
los ejercicios. El simulacro es de 20 preguntas y no puntúa: dice cuáles están bien y cuáles mal.

## Numeración de las fuentes

| Aquí | Guion de clase, resúmenes, campus, libretas | Apuntes sueltos en inglés y `Estadistica` |
| --- | --- | --- |
| 1 Descriptiva | 1 | 1 |
| 2 Probabilidad | dentro del 5 (fiabilidad) | 2 (`Tema-2`, `Estadistica`) |
| 3 Variables aleatorias y distribuciones | 2 (*probability models*) | 3 |
| 4 Estimación | 3 (inferencia), primera mitad | 4 (*estimation*) |
| 5 Contrastes | 3 (inferencia), segunda mitad | 5 (*hypothesis testing*) |
| 6 Relación entre variables | 4 (*multivariate analysis*) | 6 (regresión), sin χ² |
| 7 Fiabilidad | 5 (*reliability analysis*) | no está |

Cambios frente al guion de clase: la inferencia se parte en dos, porque cae en todos los exámenes y son dos destrezas distintas; y la
probabilidad sale de fiabilidad y va antes, porque la necesitan la binomial y los sistemas.

**Mejor fuente por tema:** 1, `apuntes-tema-1` y el resumen final; 2, `Estadistica`; 3, `RESUMEN-tema-2` y la libreta en inglés de 130
páginas (la que más ejercicios resueltos trae); 4 y 5, `teoria-tema-3-subrayada` (el guion) y el esquema de la libreta en español de
20 páginas para elegir el contraste; 6, `teoria-tema-4-subrayada`; 7, `RESUMEN-tema-5` y la libreta en inglés.
Casi todo lo bueno está en inglés; se redacta en español y se da el nombre inglés de cada contraste, que es como sale en R.

## Temas propuestos: 7 temas, 45 lecciones

### 1. Estadística descriptiva (6) — prioridad alta

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| Tipos de variable y su gráfico | Clasificar una variable y elegir gráfico y medida | «¿Cuál es la variable y cómo se clasifica?» |
| Tabla de frecuencias | Completar nᵢ, fᵢ, Nᵢ, Fᵢ con datos sueltos | Tabla con huecos |
| Media, mediana y moda | Calcularlas desde la tabla e interpretarlas | «Halla, si se puede, media, mediana y moda» |
| Cuartiles y percentiles | Leerlos en una salida de R e interpretarlos | «Está en el percentil 36: ¿qué significa?» |
| Dispersión y coeficiente de variación | Comparar dos muestras, también con unidades distintas | «¿Cuál tiene menos dispersión?» |
| Diagrama de caja y atípicos | Dibujarlo, emparejarlo con sus datos y decidir si un valor es atípico | Cajas de dos muestras; «¿es atípico 51?» |

Fuera: agrupar en intervalos y la construcción del histograma, salvo reconocerlo.

### 2. Probabilidad (4) — prioridad media

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| Sucesos, unión e intersección | Escribir un enunciado con sucesos y usar el complementario | «Representa en sucesos los datos» |
| Probabilidad condicionada | Distinguir P(A∩B) de P(A\|B) y completar una tabla de doble entrada | Hogares con televisor y tableta |
| Independencia | Comprobarla y multiplicar solo cuando toca | Base de la binomial y la fiabilidad |
| Probabilidad total y Bayes | Montar el árbol y sumar ramas | La pregunta 10 de los dos test |

Fuera: combinatoria (solo el número combinatorio, en la binomial), axiomas y Laplace.

### 3. Variables aleatorias y distribuciones (8) — prioridad alta

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| Variable discreta: E(X) y σ | Montar la tabla de probabilidades y calcular media y desviación | Ingreso por persona |
| Densidad y distribución | Hallar la constante, calcular P como área y E(X) | «¿Qué valor de k…?»; «¿qué expresa la densidad?» |
| Binomial | Reconocerla y usar el complementario | «2 o más reventones entre 80» |
| Normal y tipificación | Pasar a N(0, 1) y usar los valores que da el enunciado | «Probabilidad de más de 11 s» |
| Combinación lineal y TCL | Media y desviación de aX + b y de una suma | Y = 7 − 3X; ingresos de 64 personas |
| Exponencial | Pasar de la media a λ, probabilidad entre dos valores, despejar t | «Entre 5 y 10 minutos» |
| Poisson y su relación con la exponencial | Cambiar de tiempo entre sucesos a número de sucesos | «3 o más oscilaciones en 40 min» |
| Weibull | Usar F(x) con k y λ y decir si algo se desgasta | «Reventón antes del minuto 35» |

Fuera: gamma, demostraciones y reproductividad. La función gamma de la Weibull no se pide.

### 4. Estimación (6) — prioridad alta

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| Muestra, población y estimador | Dar la estimación puntual y decir por qué no es el parámetro | «¿Coincide con la media de la ciudad?» |
| Media muestral y su distribución | Usar σ/√n y elegir z o t | Base del resto |
| Intervalo para la media con σ conocida | Hallar el valor crítico y el intervalo | Intervalo al 80 % |
| Intervalo para la media con σ desconocida | Elegir los grados de libertad y no equivocarse de valor | Intervalo al 90 % con n = 22 |
| Intervalo para la proporción; qué significa la confianza | Calcularlo, interpretarlo y prever su anchura | «¿Qué ocurre si aumenta la varianza?» |
| Tamaño de la muestra | Despejar n y redondear hacia arriba; caso peor p = 0,5 | «Error menor que 0,04 al 95 %» |

Fuera: intervalo de la varianza (está en los apuntes; 0 de 5) y propiedades de los estimadores, que quedan para el test.

### 5. Contrastes de hipótesis (8) — prioridad alta

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| Hipótesis, errores y p-valor | Poner en H₁ lo que se quiere probar y decidir con α | Está en todas |
| Normalidad: Shapiro-Wilk | Leer la salida de R y concluir | «¿Es adecuado suponer normalidad?» |
| Una media: t o Wilcoxon | Elegir, plantear y leer la salida | «¿Menor que 4 horas?» |
| Una media a mano | Calcular el estadístico y compararlo con el valor crítico | «¿Es inferior a 435 euros?» |
| Proporciones | Plantear y resolver el de una; reconocer el de dos | «¿Es superior al 75 %?» |
| Dos varianzas: F o Levene | Elegir según la normalidad | «¿La dispersión es distinta?» |
| Dos promedios: independientes o relacionados | Distinguirlos y elegir t, Welch o Wilcoxon | La más repetida del tema |
| ¿Qué contraste toca? | Recorrer el árbol completo con enunciados de examen | Todas las anteriores |

Fuera: potencia, contraste de la varianza de una población y ajuste a otras distribuciones.

### 6. Relación entre variables (7) — prioridad alta

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| Tabla de contingencia y frecuencias esperadas | Montar la tabla desde un texto y calcular Eᵢⱼ | Informe de averías |
| χ² y coeficiente de contingencia | Calcularlos e interpretar C | «Calcula C. ¿Apoya tu respuesta?» |
| Test de independencia | Hipótesis, grados de libertad, condición de las esperadas y unir columnas | Test completo |
| Covarianza y correlación | Interpretar R y la matriz; mirar el valor absoluto | «¿Qué variable está más correlacionada?» |
| Test de correlación de Pearson | Hipótesis sobre ρ, requisitos y conclusión; no implica causa | p-valor de 1,367 · 10⁻⁵ |
| Recta de regresión y predicción | Hallar la recta, predecir y explicar qué es R² | Predicción con β₀ y β₁ |
| Residuos | Leer el gráfico Q-Q y el de residuos frente a predichos | «Razona la normalidad de los residuos» |

Fuera: regresión múltiple y no lineal, ANOVA y fórmulas de los intervalos de predicción (0 de 5). R² ajustado y la diferencia entre
los dos intervalos, en dos líneas, porque salen en el test del campus.

### 7. Fiabilidad (6) — prioridad alta

| Lección | Qué sabrá hacer | Pregunta que resuelve |
| --- | --- | --- |
| Función de fiabilidad y tasa de fallo | R = 1 − F, h = f/R, y decir si se degrada | «Calcula h(t)» |
| Sistemas en serie | Dibujar los bloques y multiplicar | «Alto nivel si funcionan todos» |
| Sistemas en paralelo; redundancia activa y pasiva | Usar 1 − ∏(1 − Rᵢ) | «Se duplica el subsistema» |
| Sistemas mixtos | Pasar del texto al diagrama y reducirlo por bloques | El ejercicio 5 entero |
| Componentes con distribución | Calcular cada R(t) en su instante y combinarlas | Tren y autobús |
| Un componente ha fallado | Rehacer el diagrama y la probabilidad condicionada | «¿Y si falla el cableado?» |

Fuera: tablas de verdad largas y tasa de fallo media en un intervalo.

## Cómo se diseña en la web

- **Lección:** como en Álgebra («Receta»): tres hojas de teoría, «Cómo se calcula» en letras y sin números, y reto solo si el dibujo
  lo pide. En las de elegir contraste, la cuarta hoja es «Cómo se decide». Se reutiliza `Leccion` de `uni-alg/hojas.tsx`.
- **Cerrar cada resolución con la frase escrita:** en el examen se puntúa la conclusión justificada («no hay evidencia suficiente
  para…»). Todo ejercicio resuelto termina con ella.
- **Hoja de datos del examen:** en los ejercicios de los temas 3 a 6, el formulario y los valores tal como se dan, con alguno de sobra.
- **Test** por tema y simulacro, en `src/content/university/tests/estadistica/`; dudas en `src/lib/tutor/dudas/uni-est<N>.ts`.

**Piezas por crear** (en `uni-est/`):

| Pieza | Qué hace | Base existente |
| --- | --- | --- |
| `distribucion.tsx` (la común; Temas 3, 4 y 5) | Curva normal, t, χ², exponencial o Weibull con el área sombreada. Se arrastra el límite sobre la curva y se lee la probabilidad; al revés, se fija el área y se lee el valor. Una cola, dos colas o centro | `uni-calc/grafica.tsx` sirve: `Grafica`, `Curva`, `AreaEntre`, `ArrastreX`, `Vertical`. `Phi` está en `bach1/dist1b.ts`; faltan las funciones de t y χ² y sus inversas |
| `barras.tsx` | Función de masa de binomial y Poisson; se pulsan los valores que cuentan | Idea de `DragBars` en `bach1/DistribucionesLessons.tsx` |
| `caja.tsx` | Diagrama de caja vertical con vallas y atípicos | `BoxPlot` de `eso4a/estadistica-dibujo.tsx` (horizontal, ya admite atípicos) |
| `salida-r.tsx` | Salida de R; se pulsa el dato que decide | `Terminal` de `uni-inf/sistema.tsx` o `Salida` de `uni-inf/programa.tsx` |
| `arbol.tsx` | Árbol para elegir contraste; se recorre pulsando | `Encargos` de `uni-inf/sistema.tsx` para clasificar enunciados |
| `contingencia.tsx` | Tabla observada y esperada con sus totales | `Tabla` de `uni-inf/dibujo.tsx` |
| `nube.tsx` | Nube de puntos, recta y residuos; se mueve la recta | `grafica.tsx`; reto parecido en `uni-pcp/F04Regresion.tsx` |
| `bloques.tsx` | Diagrama de bloques en serie y paralelo; pulsar un bloque lo hace fallar y se ve si queda camino | `Bloque` y `Cable` de `uni-inf/hardware.tsx` |

Dibujo en SVG técnico, estilo Máquinas Eléctricas, con pocos elementos por paso. Se arrastra sobre la propia curva: sin deslizadores.
Las lecciones de Bachillerato (`bach1/DistribucionesLessons2.tsx`, `bach2/EstimacionLessons.tsx`) valen de referencia, no se copian.

## Banco de ejercicios (recuento aproximado de apartados)

| Tema | Apartados de examen | Preguntas del campus |
| --- | --- | --- |
| 1 | 19 | 20 |
| 2 | 3 | unas 9 (del tema 5 del campus) |
| 3 | 19 | 20 |
| 4 | 13 | unas 10 |
| 5 | 14 | unas 15 |
| 6 | 20 | 20 |
| 7 | 16 | unas 11 |

Son unos 104 apartados. Los 17 de mayo de 2022 no tienen enunciado: hay que reconstruirlo desde la solución o usarlos de idea. Además,
la libreta en inglés trae muchos ejercicios de clase resueltos (están numerados por tema; en la parte 3 pasan de 25) y repasa alguno
de examen de 2012. El Tema 2 necesita ejercicios propios o de esa libreta. Hay que cambiar los contextos con nombres reales.

## Errores de las fuentes que no hay que copiar

**Soluciones de examen**

- Junio 2024, 1e: da S = 1,24 y CV = 86,48 %. 1,24 es la varianza (167,40/135); S = 1,1136 y **CV = 77,66 %**. La conclusión no cambia.
- Mayo 2024, 3d: dice que un intervalo más ancho con la misma muestra tiene menos confianza. Es al revés: **tiene más**. Y el extremo
  inferior es 299,247, no 299,427 (302 − 2,015 · 3,3466/√6).
- Mayo 2024, 3b: para el piloto 2 usa el p-valor 0,01545 (que es de otra muestra) y a la vez «no rechaza». El suyo es 0,8864.
- Mayo 2024, 2d: ofrece como alternativa aproximar por la normal y da 0,509; el valor exacto es **0,606**. Con np = 2,03 no se puede.
- Junio 2024, 5e: la segunda interpretación (0,9993) no vale: si la cámara 3 no ve defecto, la probabilidad es 1.
- Mayo 2022, 1c: escribe e^(−t/22) = ln 0,1; es e^(−t/22) = 0,1. El resultado sí está bien (escribe 50,65 min; redondeado es 50,66). En 5c escribe 0,999 por 0,9999.

**Enunciados con datos imposibles**

- Shapiro-Wilk de mayo de 2024: con n = 6, un W menor debe dar un p-valor menor, y no ocurre (0,7547 → 0,0040; 0,7076 → 0,8864). En
  junio, W = 0,70 con p = 0,78 y n = 10 000 tampoco es posible. En ese examen, el RIC de la ciudad B es 409,6 y no 272,8.
- Matriz de correlaciones de mayo de 2025: las tres primeras variables dan un determinante de −0,689, y no puede ser negativo.
- Junio 2024, datos: «P(χ²₄ > 9,488) = 0,95» es P(χ²₄ < 9,488) = 0,95; igual los otros tres.
- Test de junio de 2024: la 2 tiene dos falsas (la varianza sí puede superar al rango: con 0 y 10 vale 50); en la 3, 2,5x − 2 es negativa
  para x < 0,8, así que no es densidad; en la 7, 3 · 6 = 18, y R² no puede pasar de 1: ninguna opción vale (la plantilla marca 0,5).

**Test del campus y apuntes**

- Campus, tema 4: dice que la suma de los residuos puede no ser 0. En la recta de mínimos cuadrados con término independiente es 0 siempre.
- Campus, tema 2: la función de distribución F(x) = P(X ≤ x) es continua por la derecha, no por la izquierda.
- Campus, tema 5: P(A∪B) sin saber si son independientes da por buenas dos respuestas; solo vale «entre 0,4 y 0,7».
- Libreta en español, tema 1: tiene cambiadas las definiciones de discreta y continua (pone el tiempo como discreta).
- Resumen final, tema 2: la función de distribución no es la derivada de la densidad; es la densidad la que deriva de ella.
- Varias fuentes escriben «acepto H₀». Aquí, siempre «no se rechaza H₀».

## Criterios

- **Genérico:** en `source`, solo «Examen final» o «Hoja de problemas». Sin nombres reales en los enunciados.
- **Notación:** S es la cuasidesviación (n − 1), que es la que da R; N(μ, σ) con la desviación; Exp(λ) con media 1/λ; W(k, λ) con k de
  forma y λ de escala. Los cuartiles de R pueden no coincidir con los calculados a mano: en los ejercicios se dan.
- **Wilcoxon** se plantea sobre la mediana y la t sobre la media, como en los apuntes.
- **Proporción:** los apuntes piden n ≥ 30; por eso el test de mayo de 2024 responde que con n = 20 no se dan las condiciones.

## Orden de producción

1. **Tema 3**: crea `distribucion.tsx`, de la que dependen el 4 y el 5.
2. **Tema 4** y **Tema 5**: lo que cae en todos los exámenes.
3. **Tema 7**: 2 puntos casi fijos y se aprende rápido. Las propiedades básicas de probabilidad se recuerdan en su primera lección.
4. **Tema 6**, **Tema 1** y **Tema 2**. El simulacro, al final.

## Decisiones pendientes

1. **Contrastes a mano:** recomiendo mantenerlos (una lección y parte de la de proporciones), aunque solo salen en un examen de cinco,
   porque allí valen 1,4 puntos.
2. **Teoría escrita** (1,2 puntos en un examen de cinco): recomiendo incluir esas dos preguntas como ejercicios, sin sección propia.

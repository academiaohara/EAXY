# Matemáticas de Bachillerato y Ciencias Sociales

[Índice de diseño](README.md) · [Guía de la libreta](../cuaderno-libreta.md)

**Dirección visual.** Ejes de trazo fino, unidades visibles, marcas huecas y llenas distinguibles incluso en gris. La gráfica guarda el rastro de una decisión. Una banda pequeña recoge su consecuencia algebraica. En CCSS, las unidades de las situaciones reales permanecen junto a las cantidades durante todo el movimiento.

<a id="curso-6"></a>

## Matemáticas I · El punto que no arregla la curva

[Continuidad de una función en un punto](../../src/components/lesson/notebook/bach1/L89Continuidad.tsx) · `continuidad-punto-1bach` · `n1b-89`

> En el informe falta una lectura en x = 2. Decide si una sola muestra puede hacer continua la función.

**Mesa.** Dos lupas avanzan hacia la misma abscisa, una por cada rama. Las lupas no leen el valor del punto aislado. Solo cuando el alumno ha marcado ambas alturas aparece una chincheta para fijar f(2). También puede guardar la chincheta en un hueco rotulado «No basta modificar el punto».

**Comprobar.** Para f(x) = (x² − 4)/(x − 2) fuera de 2, las dos ramas apuntan a 4. La chincheta debe cerrar el hueco en (2, 4). En el siguiente caso, la rama izquierda es x + 2 y la derecha x + 3. Las alturas 4 y 5 impiden arreglarlo con un punto. Aceptar el diagnóstico solo si ha identificado ambas alturas. Al equivocarse, fijar un aumento común y mostrar que el salto persiste. Justificar los límites con las expresiones, más allá de la aproximación de las lupas.

**Reutilización.** Convertir la misma mesa en una prueba de derivabilidad. Dos reglas coinciden en el punto y discrepan en pendiente en el vértice de |x|.

<a id="curso-7"></a>

## Matemáticas Aplicadas a las CCSS I · El año que falta

[Anualidades de capitalización](../../src/components/lesson/notebook/bach1/Fi118Capitalizacion.tsx) · `anualidades-capitalizacion-ccss1` · `n1b-118`

> Dos personas aportan el mismo dinero, pero una empieza antes. Reconstruye sus saldos sin perder de vista cuándo ingresa cada una.

**Mesa.** Una línea del tiempo de tres años lleva sobres de aportación y sellos de cierre. El alumno encaja cada sobre antes o después del cierre. Al pasar una regla de izquierda a derecha, aparece una capa de intereses sobre el dinero ya depositado. Cada capa conserva una muesca que señala su año de origen.

**Comprobar.** Tres aportaciones de 100 €, al 10 % efectivo anual en un ejemplo ficticio. Valorar en t = 3 justo después de la última aportación vencida. Los ingresos en t = 1, 2, 3 dan 121 + 110 + 100 = 331 €. En t = 0, 1, 2 dan 133,10 + 121 + 110 = 364,10 €. La diferencia equivale a capitalizar un año más el primer saldo. Si se atribuye interés al último ingreso vencido, iluminar el intervalo de tiempo que realmente queda, de longitud cero.

**Otra vuelta.** Retirar una aportación de la línea y pedir que se localice cuál falta a partir de la diferencia entre dos saldos. El cálculo queda visible al desplegar el sobre.

<a id="curso-8"></a>

## Matemáticas II · El depósito y la gráfica rota

[Integral definida y teorema fundamental](../../src/components/lesson/notebook/bach2/Pt164Integral.tsx) · `integral-definida-tfc-2bach` · `n2b-164`

> El medidor de caudal funciona, pero se ha perdido el registro de volumen. Reconstrúyelo a partir de la señal.

**Mesa.** Arriba, una banda de caudal neto con entrada positiva y salida negativa. Abajo, un registro de volumen que comparte el reloj. El alumno pone marcas donde cambia el régimen, recoge el área con una plantilla y traza el tramo correspondiente del registro. Un depósito lateral muestra el nivel solo al probar.

**Comprobar.** Comenzar con 6 L. Caudales de +2 L/min durante 3 min, 0 durante 1 min y −3 L/min durante 2 min. El registro pasa por (0, 6), (3, 12), (4, 12) y (6, 6). Validar pendientes y continuidad, admitiendo subdivisiones colineales. Si vuelve a 6 L con trazado incorrecto, superponer el primer tramo cuyo incremento no coincide con el área con signo. En los saltos de caudal la acumulación sigue siendo continua.

**Otra vuelta.** Cambiar el nivel inicial y desplazar la curva completa sin tocar sus pendientes. Después usar una entrada lineal creciente y pedir un tramo curvo. Relacionar cada instante regular con la derivada de la acumulación.

<a id="curso-9"></a>

## Matemáticas Aplicadas a las CCSS II · Toda una arista vale lo mismo

[Tipos de soluciones](../../src/components/lesson/notebook/bach2/Pl154Tipos.tsx) · `tipos-soluciones-pl-ccss2` · `n2b-154`

> El taller necesita dos planes de producción diferentes que le den el mismo beneficio máximo. Demuestra que existen o que es imposible.

**Mesa.** Sobre una región factible construida con transparencias, una regla de isobeneficio conserva su orientación al moverse. El alumno la lleva al último contacto posible. Puede marcar un vértice o pasar un lápiz por el segmento completo. Una pequeña orden de producción refleja cualquier punto que toque.

**Caso de prueba.** Variables continuas x, y ≥ 0 con x ≤ 4, y ≤ 3, x + y ≤ 5. Para maximizar 2x + 2y, el valor máximo es 10 en todo el segmento entre (2, 3) y (4, 1). Debe marcar los dos extremos, en cualquier orden, y comprobar un punto interior. Si solo marca un vértice, la regla recorre la arista sin cambiar el importe.

**Otra vuelta.** Cambiar la función a 3x + 2y. La regla gira y el único óptimo pasa a (4, 1), con valor 14. Evitar que se memorice «siempre el vértice más a la derecha» reflejando el problema en la siguiente variante.

## Ideas para una segunda tanda

| Curso | Encargo | Qué cambia respecto a la primera práctica |
| --- | --- | --- |
| Matemáticas I | Componer dos giros y una ampliación con números complejos sobre un emblema asimétrico | Recuperar el multiplicador a partir de la figura final |
| CCSS I | Recuperar la correlación perdida al incorporar un dato influyente | El alumno puede excluirlo para comparar, pero debe volver a incluirlo al emitir su diagnóstico |
| Matemáticas II | Encontrar dos figuras distintas con la misma imagen bajo una matriz singular | El desplazamiento entre originales revela una dirección del núcleo |
| CCSS II | Construir intervalos de confianza en muchas muestras y levantar después la tapa que oculta el parámetro | Ver qué intervalos cubren el mismo valor y qué cambia al aumentar el tamaño muestral |

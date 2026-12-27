# Química (1.º de ingeniería) — temario y decisiones

**Estado (26-12-2026): en la plataforma, pendiente de que el usuario lo revise.** 9 temas, 51 lecciones, 112 ejercicios resueltos y test por tema con simulacro. Lo que sigue es el plan con el que se produjo.

**Decisiones del usuario (27-12-2026):** añadida la lección de disoluciones reguladoras (Tema 8, lección 7), con 2 ejercicios y 2 preguntas de test. El laboratorio no se añade: solo entra lo del examen escrito.

**Ampliación (27-12-2026):** todo lo que este documento da como «fuera» (salvo el laboratorio) tiene ya lección y ejercicio: 14 lecciones (qca1-07/08, qca2-07/08/09, qca3-06/07/08/09, qca4-06, qca6-06, qca7-07, qca9-07/08) y 15 ejercicios. Contenido general, no sacado de exámenes ni apuntes; pendiente de revisión. Datos en `notebook/uni-extra/qui.tsx` y `ej-qui.ts`; plantilla en `LeccionDatos.tsx`.

- **Slug:** `quimica`. **Carpeta de código:** `notebook/uni-qui/`. **Claves de lección:** `qca<N>-0k` (`qca1-01`…). No se usa
  `qui…`, porque `qui2-01` se confundiría con `qui2b-01`, de School.
- **Fuente:** carpeta local «Quimica» (fuera de git), 29 PDF: exámenes de 2018 a 2024, apuntes de cinco alumnos y guiones de
  prácticas. Casi todo está escaneado.
- **Estado (25-12-2026):** propuesta de organización; no hay nada programado.

## Qué se pregunta en el examen

Hay **8 convocatorias distintas, todas legibles**: 2 primeros parciales (P) y 6 exámenes de mayo o junio (F), que sirven a la
vez de segundo parcial y de final. Todos llevan solución, oficial o de un alumno; la de F 2019 se corta en la pregunta 7, y en las de
F 2018 y P 2019 no se ven las fórmulas (imágenes perdidas), así que esas cuentas hay que rehacerlas.

| Convocatoria | Formato | Puntos |
| --- | --- | --- |
| P 2019 y P 2021 | Verdadero o falso razonado (12 apartados) y 4 o 5 problemas | 10; el V/F vale 3 |
| F 2018 | 1 bloque de V/F (10 apartados) y 6 problemas | Suman 12; el V/F vale 2,5. No consta qué hace cada modalidad (tanto las preguntas 1 a 6 como las 2 a 7 suman 10) |
| F 2019 | 7 problemas y 1 pregunta de V/F (4 apartados) | 100; el V/F vale 10. Parcial: 60 |
| F 2022 y F 2023 (A) | 2 problemas (20 + 20) y 8 preguntas de opciones A–E con cuentas (60) | 100. Parcial: 60 |
| F 2023 (B) | 1 bloque de V/F (10 apartados) y 6 preguntas con cuentas | Suman 11,5; el V/F vale 2. No consta el reparto (1 a 6 y 2 a 7 suman 10, igual que en 2024) |
| F 2024 | 1 bloque de V/F (15 apartados) y 6 problemas | Final, 1 a 6: 10. Parcial, 2 a 7: 10. El V/F vale 3 |

- **Duración:** no aparece en ningún examen.
- **Hay que justificar siempre.** En 2023 (A) no se corrige una opción marcada sin desarrollo.
- **Se repiten problemas casi iguales:** la pila Ni/Co (2018 y 2022), la mezcla de He, N₂ y vapor de agua (2019 y 2023),
  N₂O₄ ⇌ 2 NO₂ (2018 y 2023), SF₄ (2018 y 2019) y diluir amoniaco y hallar el pH (2022 y 2023).

### Qué cae y cuántas veces

La primera parte se puede preguntar en los 8 exámenes; la segunda, solo en los 6 de mayo o junio.

| Tipo de pregunta | Frecuencia | Tema |
| --- | --- | --- |
| Mezcla de gases: presiones parciales y fracciones molares | 8 de 8 | 4 |
| — con vapor en equilibrio: gas recogido sobre un líquido, saturación, qué condensa | 7 de 8 | 4 |
| Reactivo limitante, exceso y rendimiento | 7 de 8 | 1 |
| Lewis, geometría y polaridad | 7 de 8 | 2 |
| Fuerzas intermoleculares y orden de puntos de ebullición | 7 de 8 | 3 |
| Fórmula empírica o molecular, o composición porcentual | 5 de 8 | 1 |
| Preparar o diluir una disolución (sola o dentro de otro problema) | 4 de 8 | 1 |
| Configuración, números cuánticos, radios, ionización | 4 de 8 | 2 |
| Diagrama de fases p-T: dibujarlo y leerlo | 2 de 8 (los dos primeros parciales) | 3 |
| Celda unidad cúbica | 2 de 8 (un apartado de V/F) | 3 |
| Pila o reacción redox: semirreacciones, ánodo, cátodo y potencial | 6 de 6 | 9 |
| — con ecuación de Nernst y constante de equilibrio | 5 de 6 | 9 |
| pH de un ácido, una base o una sal débil | 6 de 6 | 8 |
| — hidrólisis de una sal o pH en el punto de equivalencia | 3 de 6 | 8 |
| Cinética (algún problema) | 6 de 6 | 6 |
| — órdenes y k con una tabla de velocidades | 3 de 6 | 6 |
| — mecanismo: etapa lenta y ecuación de velocidad | 3 de 6 | 6 |
| Le Châtelier razonado | 5 de 6 | 7 |
| Kc o Kp con tabla de equilibrio | 4 de 6 | 7 |
| ΔH, ΔS y ΔG de reacción | 4 de 6 (temperatura de espontaneidad, 3 de 6) | 5 |
| Calorimetría: bomba, o metal caliente en agua | 3 de 6 | 5 |
| K a otra temperatura (van 't Hoff) | 3 de 6 | 7 |

## ¿Tiene test?

**Sí: `theoryExam: "test"`.** Los 8 exámenes llevan apartados cerrados: 63 de verdadero o falso y 16 de opciones. En el
examen final pesan entre el 10 % (2019) y el 60 % (2022 y 2023 A); en el segundo parcial, hasta el 67 % (40 de 60). No es un test puro: se puntúa el razonamiento, así que el test se usa para decidir y justificar, y el grueso
del estudio sigue siendo resolver problemas. No hay preguntas de teoría para desarrollar.

- `TestQuestion` admite cuatro opciones. Las cuestiones de V/F se convierten en «¿cuál es verdadera y por qué?», con motivos
  distintos en las opciones. Las de A–E se quedan en cuatro. La explicación por pasos es lo que hay que escribir en el examen.
- Las cuentas largas de opción múltiple van también como ejercicio resuelto.

## Temas propuestos

Los apuntes traen cinco temas (los de «Apuntes I» son seis porque parten el último en dos). Aquí son **nueve**, más cortos y
con un tipo de problema cada uno. Cambios:

- El tema 1 de los apuntes se parte en estequiometría y enlace, que caen en preguntas distintas.
- Las disoluciones pasan al tema 1: es el mismo cálculo con moles.
- **Gases y presión de vapor tiene tema propio**: sale en todos los exámenes y es lo menos conocido desde Bachillerato.
- «Cinética y equilibrio» y «ácido-base y redox» se separan. ΔG se une a K en el tema 7.

Primer parcial, temas 1 a 4 (`term: 1`); segundo, 5 a 9 (`term: 2`). Son 51 lecciones. Prioridad: A alta, M media, B baja.

### 1. Estequiometría y disoluciones (6)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Formular lo que sale en los problemas | Escribir óxidos, ácidos, hidróxidos y sales del enunciado | Paso previo de casi todos | M |
| Mol, masa molar y composición | Pasar de gramos a moles y dar el % en masa | Composición de un compuesto | M |
| Fórmula empírica y molecular | Sacarla del % o de los gramos de CO₂ y H₂O | Combustión; compuesto de N, H y Cl | A |
| Ajustar y calcular con la reacción | Ajustar y pasar de una sustancia a otra, con riqueza | Combustiones, Cu impuro | A |
| Reactivo limitante y rendimiento | Hallar limitante, exceso que sobra y rendimiento | Sale en 7 de 8 | A |
| Disoluciones: molaridad y dilución | Usar densidad y % para tomar el volumen necesario; qué es una disolución saturada | HNO₃ comercial, NH₃ al 10 %; V/F | A |

### 2. Átomo, tabla periódica y enlace (6)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Partículas, orbitales y números cuánticos | Leer Z, A y carga; decir si (n, l, m) existe y cuántos orbitales hay | V/F | M |
| Configuración electrónica e iones | Escribirla, contar electrones de valencia y ver isoelectrónicos | V/F; Mg²⁺, Na⁺ y Ne | M |
| Propiedades periódicas | Ordenar radios atómicos e iónicos, ionización y afinidad | Opción múltiple | A |
| Tipos de enlace | Distinguir iónico, covalente y metálico y decir qué es molécula | KBr frente a PH₃ | A |
| Estructuras de Lewis | Repartir electrones; carga formal, octeto ampliado, iones | PH₃, SF₄, SO₄²⁻, NOCl | A |
| Geometría y polaridad | Pasar de pares de electrones a forma y a momento dipolar | Sale en 7 de 8 | A |

### 3. Fuerzas intermoleculares, sólidos y cambios de fase (5)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Fuerzas intermoleculares | Decir cuáles hay en cada sustancia | Apartado fijo tras Lewis | A |
| Ordenar puntos de ebullición | Comparar y justificar con fuerzas o enlace | H₂O, H₂S, H₂Te…; Cl₂ e I₂ | A |
| Tipos de sólido y celda unidad | Reconocer el sólido por sus propiedades; contar átomos de una celda | V/F | M |
| Propiedades de los líquidos | Presión de vapor, viscosidad, tensión superficial y menisco | V/F | M |
| Diagrama de fases | Dibujarlo con los datos y leer qué pasa al cambiar p o T | Problema de primer parcial | A |

### 4. Gases y presión de vapor (5)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Gas ideal y densidad | Usar pV = nRT, comparar dos estados, hallar M; cuándo deja de ser ideal | V/F; masa molar de un gas | A |
| Mezclas: ley de Dalton | Sacar presiones parciales, fracción molar y % en volumen | Sale en 8 de 8 | A |
| Gas recogido sobre agua | Restar la presión de vapor antes de calcular moles | O₂, H₂, N₂ recogidos | A |
| Grado de saturación | Decidir si está saturado y calcularlo tras una expansión | Expandir hasta 10 u 80 L | A |
| Comprimir una mezcla con vapor | Demostrar que condensa y cuánto líquido se forma | N₂ con etanol; O₂, CO₂ y agua | A |

### 5. Termoquímica (6)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Calor, trabajo y ΔU | Aplicar el primer principio con sus signos | Agua que se calienta y se evapora | M |
| Calorimetría | Igualar calores; pasar de bomba a kJ/mol | Metal en agua; sacarosa, ácido oxálico | A |
| Entalpías de formación y Hess | Calcular ΔH de reacción, o despejar una ΔHf | SnO₂ con CO; propano | A |
| Entropía | Predecir el signo y calcular ΔS° | V/F y apartado de problema | M |
| Energía de Gibbs y temperatura | Decidir espontaneidad y hallar la T en que cambia | 3 de 6 | A |
| Problema completo | Encadenar ΔH, ΔS, ΔG y T | NaHCO₃ | A |

### 6. Cinética (5)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Velocidad y ecuación de velocidad | Escribir v = k[A]ᵐ[B]ⁿ y dar las unidades de k | V/F | M |
| Órdenes con datos | Comparar experimentos, sacar órdenes y k | 3 de 6 | A |
| Energía de activación y Arrhenius | Leer el perfil y comparar k a dos T o con catalizador | HI con platino | M |
| Mecanismos | Dar molecularidad, sumar etapas y hallar v con la etapa lenta | NO + H₂; NO₂ + CO | A |
| Intermedio en equilibrio previo | Eliminar el intermedio de la ecuación de velocidad | H₂ + I₂, orden 1/2 | A |

### 7. Equilibrio químico (6)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Kc, Kp y sólidos | Escribirlas y pasar de una a otra | Apartado a) habitual | A |
| Cociente Q y sentido | Comparar Q con K | V/F; Kc entre 100 y 150 | A |
| Tabla de equilibrio | Plantear x y resolver con moles o con presiones | 4 de 6 | A |
| Le Châtelier | Razonar T, V, adición, sólido y catalizador | 5 de 6 | A |
| ΔG° y K; van 't Hoff | Sacar K de ΔG° y llevarla a otra T | 3 de 6 | A |
| Descomposición de un sólido | Presiones y masa sólida que queda | NaHCO₃ a 125 °C | M |

### 8. Ácidos y bases (6)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Pares conjugados y anfóteros | Señalar ácido, base y conjugados | V/F | M |
| pH de ácidos y bases fuertes | Calcularlo, también con Ca(OH)₂ y HCl 10⁻⁸ M | V/F | M |
| Ácidos y bases débiles | Hallar pH, α o concentración con Ka o Kb | Aspirina, NH₃, HCN | A |
| Hidrólisis de sales | Decidir si es ácida, básica o neutra y calcular el pH | Sal para pH 9,23 | A |
| Neutralización y equivalencia | Volumen o masa de base y pH final de la sal formada | HCN con KOH; acético con NaOH | A |
| Curva de valoración e indicador | pH antes y después de la equivalencia; elegir indicador | V/F | M |

### 9. Redox y electroquímica (6)

| Lección | Qué sabrá hacer | Pregunta que resuelve | |
| --- | --- | --- | --- |
| Número de oxidación | Reconocer si es redox, oxidante y reductor | V/F | M |
| Ajuste por ion-electrón | Ajustar en medio ácido y dar la ecuación molecular | KMnO₄ + KI; Cu + H₂SO₄ | A |
| La pila | Ánodo, cátodo, reacción global y notación | 6 de 6 | A |
| Potencial, ΔG° y K | Calcular E°, espontaneidad y K | 6 de 6 (K, en 5) | A |
| Ecuación de Nernst | Hallar E, ver si la pila se invierte, despejar pH | 5 de 6 | A |
| Electrólisis y corrosión | Ánodo y cátodo al forzar la reacción; metal de sacrificio | V/F | B |

### Qué queda fuera

- Hibridación, orbitales moleculares y ciclo de Born-Haber: no se preguntan en ningún examen.
- Densidad y empaquetamiento de cristales: solo se pide contar átomos de una celda cúbica.
- Propiedades coligativas, ley de Henry, separación de mezclas y diagramas de aleaciones.
- Clausius-Clapeyron y ecuaciones integradas de velocidad (semivida): están en los apuntes, pero no en estos exámenes.
- Disoluciones reguladoras, Kps y leyes de Faraday: tampoco salen. Si el usuario quiere cubrirlas, lo primero sería una
  lección de reguladoras, porque están en los apuntes y en las prácticas.
- Ajuste en medio básico: una nota en la lección de ion-electrón. Química orgánica: solo fórmulas dadas en el enunciado.

## Prácticas de laboratorio

Los PDF son guiones con cuestiones de dos series distintas, más un resumen de seguridad. Tratan de seguridad y material,
disoluciones, hidratación del CuSO₄, precipitación y rendimiento, calores de reacción, Le Châtelier, velocidad y órdenes,
valoraciones, dureza del agua con EDTA, reguladoras y pilas.

- **No hay ninguna prueba de laboratorio en la carpeta**, ni ninguna pregunta del examen que pida material, seguridad o
  procedimiento. Tampoco consta cómo se califican. Es la diferencia con la hoja de cálculo de Informática, que sí tiene prueba.
- **Propuesta: sin bloque propio.** Los cálculos que coinciden con el examen entran como ejercicios con `source`
  «Práctica de laboratorio»: 1 (disolución y rendimiento), 6 (órdenes) y 8 (valoración).
- Si se confirma que hay prueba, se añade un Tema 10 corto: material y seguridad, disoluciones, valoración con cálculo de
  dureza, y cuestiones de V/F.

## Cómo se diseña en la web

- **Lección:** como en las demás (`algebra-temario.md`, «Receta»): tres hojas de teoría por pasos, «Cómo se calcula» en letras y
  sin números, y reto manipulable solo donde el dibujo ayuda. La lección 5.6 («Problema completo») enseña el orden de
  cálculo y no necesita reto.
- **Ejercicios resueltos:** aquí está el peso. Los de examen llevan todos sus apartados y el razonamiento escrito, con dudas del
  tutor en `src/lib/tutor/dudas/uni-qui<N>.ts`.
- **Test por tema y simulacro.** El simulacro mezcla los nueve temas; mejor si permite elegir parcial.
- **Datos:** cada ejercicio trae los suyos, como el examen. R = 0,082 atm·L/(mol·K) en gases y 8,314 J/(mol·K) en energía.
- **Dibujo:** SVG técnico, estilo Máquinas Eléctricas, pocos elementos por paso y pocos deslizadores. Solo escritorio.

### Reutilizable (comprobado; rutas desde `src/components/lesson/notebook/`)

Lo de School sirve por su figura o su cálculo; el texto se rehace a nivel de examen. Muchas escenas no se exportan: hay que
sacarlas a una pieza común sin cambiar la lección original.

| Tema | Qué | Dónde |
| --- | --- | --- |
| 1 | Banco para ajustar reacciones (`ReactionBench`) | `interactivos/Reaccion.tsx` |
| 1 | Limitante, empírica, concentración | `fq1b/L27Limitante.tsx`, `L19Empirica.tsx`, `L24Concentracion.tsx` |
| 2 | Cajas de orbitales (`BoxRow`) | `qui2b/cajas.tsx` |
| 2 | Constructor de moléculas (sin pares libres ni octeto ampliado) | `interactivos/Moleculas.tsx` |
| 2 | Geometría (`Molecule`) y suma de dipolos (`dipole`) | `qui2b/L10Rpecv.tsx`, `L11Polaridad.tsx` |
| 3 | Puntos de ebullición; las tres fuerzas; cristal iónico y metálico | `fq1b/L11Intermoleculares.tsx`, `qui2b/L13Intermoleculares.tsx`, `L14Metalico.tsx` |
| 3 | Celdas cúbicas con recuento de átomos | `tec2b/L07Cristal.tsx` |
| 3 | Diagrama p-T del agua con recorrido | `tec2b/L18Gibbs.tsx` |
| 4 | Cilindro con émbolo (`Piston`); mezcla de gases | `uni-myt/gas.tsx`, `fq1b/L23Mezclas.tsx` |
| 5 | Vaso, termómetro y barras de calor | `uni-myt/calor.tsx` |
| 5 | Hess, Gibbs | `qui2b/L16Hess.tsx`, `L19Gibbs.tsx` |
| 6 | Órdenes, perfil de energía (`profilePath`), mecanismo | `qui2b/L21Orden.tsx`, `L22Arrhenius.tsx`, `L23Catalizadores.tsx` |
| 7 | Medidor de Q frente a K (`QGauge`), Le Châtelier | `qui2b/L24Kc.tsx`, `L27LeChatelier.tsx` |
| 8 | Regla de pH (`PhRuler`), curva de valoración (`titrationPh`) | `qui2b/L29Bronsted.tsx`, `L33Valoracion.tsx` |
| 9 | Ion-electrón, pila, electrólisis | `qui2b/L35IonElectron.tsx`, `L36Pilas.tsx`, `L37Electrolisis.tsx` |
| Todos | Ejes, curvas y puntos arrastrables | `uni-calc/grafica.tsx` |

Los `fq1b/tema*-sketches.tsx` no se usan: son de otro estilo.

### Piezas nuevas (`uni-qui/`)

1. **Recipiente con vapor:** `Piston` con líquido, partículas de dos gases y barras de presión parcial con el tope de la presión de
   vapor. Al bajar el émbolo, la barra del vapor se para en el tope y aparece líquido. Es la pieza más rentable.
2. **Mesa de Lewis:** pares libres, dobles enlaces, carga formal, octeto ampliado e iones; se ponen pares hasta gastar los
   electrones de valencia.
3. **Geometría con 5 y 6 pares:** `Molecule` (`L10Rpecv.tsx`) ya dibuja el balancín (SF₄) y el octaedro (SF₆); faltan las cuñas y los
   dipolos.
4. **Diagrama p-T general:** colocar punto triple, punto crítico y ebullición, y mover un punto por él (ampliación del de `tec2b`).
5. **Tabla de equilibrio:** filas inicio, cambio y equilibrio que se rellenan con fichas; sirve en los temas 7 y 8.
6. **Pila completa:** dos vasos, puente salino, voltímetro, electrodo inerte de Pt y sentido de los electrones que se invierte al
   cambiar las concentraciones.
7. **Mapa de tabla periódica** con flechas de tendencia.
8. **Símbolo ⇌ manuscrito** en `ejercicios/hand-math.tsx`: hoy no existe y lo necesitan los temas 4 y 6 a 9.

## Banco de ejercicios

Recuento aproximado, contando cada problema o cuestión con cuentas en su tema principal; los problemas mixtos se reparten.

| Tema | Problemas de examen | Apartados de V/F |
| --- | --- | --- |
| 1 | 12 | 2 |
| 2 | 9 | 10 |
| 3 | 7 | 9 |
| 4 | 8 | 3 |
| 5 | 6 | 9 |
| 6 | 6 | 5 |
| 7 | 5, y partes de otros 2 del tema 5 | 5 |
| 8 | 6 | 9 |
| 9 | 6 | 11 |
| Total | unos 65 | 63 |

- «Apuntes I» trae además decenas de problemas resueltos de seis series de clase (sin contar uno a uno; a menudo solo se copia el
  resultado, no el enunciado). Harán falta para los temas 5 a 8, que tienen pocos de examen.
- Objetivo: unos 20 ejercicios por tema, con 5 a 10 propios, y al menos 12 preguntas de test.

## Qué fuente usar

| Fuente | Contenido | Uso |
| --- | --- | --- |
| «Apuntes III» (91 p., texto) | Los cinco temas, ordenados | Base de la teoría |
| «Apuntes I» (6 PDF, a mano) | Teoría breve y problemas; indica qué no se pide | Alcance y ejercicios |
| «Apuntes II», en inglés (26 p. + 3) | Los cinco temas, muy completos | Contraste; ácido-base y redox |
| «Apuntes IV» (44 p., a mano) | Hasta valoraciones; sin redox | Solo consulta |
| «Química-Apuntes» (50 p., a mano) | Los cinco temas y algo de orgánica | Solo consulta |
| Formulario, resumen y «Lo más importante» | Fórmulas | Contraste, con cuidado |

**Duplicados:** «wuolah-free-Apuntes-Quimica-Teoria» es «Apuntes III» con anuncios. «wuolah-free-QUIMICA-2022» es el F 2022 de la
carpeta «Exámenes», con otra solución. El parcial de 2019 está dos veces, con y sin solución. **Nombre equivocado:**
«Examen2018» es de mayo de 2019, según la portada que se transparenta. Los dos exámenes de mayo de 2023 sí son distintos.

## Errores de las fuentes que no hay que copiar

- **F 2023 (A), pila Cr₂O₇²⁻/Cl₂:** pone E° = −0,003 V; es 1,33 − 1,36 = **−0,03 V**. ΔG° (+17,4 kJ) y K (9,0·10⁻⁴) sí están bien, pero
  el potencial real sale 0,217 V y no 0,193 V. Además llama reductor a K₂Cr₂O₇ y oxidante a HCl en la pila inversa: son Cr³⁺ y Cl₂.
- **F 2019 y F 2023 (A), 90 g de vapor de agua en 5 L a 27 °C:** 5 mol darían 24,6 atm, y la presión de vapor es de unas 0,035 atm. Casi
  todo condensa: la presión total es de unas 24,6 atm (He y N₂), no las 49,2 de la solución de 2023 (la de 2019 sí lo hace bien). Se cambia el agua por un gas permanente, o se pregunta lo
  que condensa.
- **F 2018, acetato:** escribe pKa = 3,74; es 4,74 (Ka = 1,8·10⁻⁵). La concentración correcta es 0,52 M. También sitúa el azufre en el
  segundo periodo: está en el tercero.
- **P 2019, diagrama de fases:** para pasar de sólido a vapor a T constante se cruza la curva **sólido-gas**, no la sólido-líquido. En la
  versión resuelta se ha perdido el signo de −70 °C.
- **P 2021, HNO₃:** la molaridad es 14,34 M; más abajo pone 14,24 M. El volumen, 8,72 mL, es correcto.
- **F 2019, solución de alumno:** dibuja SF₄ como apolar; es polar (balancín con un par libre).
- **F 2023 (B), solución de alumno:** escribe van 't Hoff como ln K₂ / ln K₁; es ln(K₂/K₁). El resultado, 554, es correcto.
- **Formulario, Arrhenius:** v₁/v₂ = e^(−Ea/R·(1/T₂ − 1/T₁)) tiene el signo cambiado; esa exponencial es v₂/v₁.
- **Resumen:** pOH = pKa + log(ácido/base) lleva **pKb**; «ΔS > 0, espontánea» vale para el universo, no para el sistema; y una sal de
  ácido y base débiles es básica si Kb > Ka (pone lo contrario).
- **«Apuntes III», ley de Boyle:** pone P₁V₂ = P₂V₂; es P₁V₁ = P₂V₂.
- **Bomba calorimétrica:** a volumen constante se mide ΔU. Los exámenes lo toman como ΔH; se avisa en la lección.

## Orden de producción

1. Tema 4 (gases y vapor): el más preguntado, con la pieza nueva más útil. Servirá de modelo.
2. Temas 1 y 2: completan casi todo el primer bloque del final.
3. Temas 9, 8 y 7: problemas fijos. La tabla de equilibrio se hace en el 7 y se usa en el 8, así que se empieza por el 7.
4. Temas 5 y 6, y por último el 3.
5. Test de cada tema junto con su tema; el simulacro, al final.

## Decisiones pendientes del usuario

1. **Laboratorio:** ¿tiene prueba propia? Sin confirmación, recomiendo no hacer bloque aparte.
2. **Signo del trabajo:** Mecánica y Termodinámica usa ΔU = Q − W; aquí los apuntes y el examen usan **ΔU = q + W**. Recomiendo
   respetar el de Química y avisarlo en la lección 5.1.
3. **Reguladoras:** no salen en los 8 exámenes, pero sí en apuntes y prácticas. Recomiendo dejarlas fuera al principio.

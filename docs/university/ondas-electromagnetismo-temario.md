# Ondas y Electromagnetismo (1.º) — temario y decisiones

**Estado (26-12-2026): en la plataforma, pendiente de que el usuario lo revise.** 7 temas, 47 lecciones y 86 ejercicios resueltos; sin test. Lo que sigue es el plan con el que se produjo.

**Decisiones del usuario (27-12-2026):** añadidas las lecciones de transitorio RC (3.6), circuito RL (6.9), corriente alterna (6.10) y oscilación forzada (7.9), con 8 ejercicios.

**Ampliación (27-12-2026):** todo lo que este documento da como «fuera» (salvo el laboratorio) tiene ya lección y ejercicio: 10 lecciones (oye1-09, oye2-08, oye3-07, oye4-06/07/08, oye6-11, oye7-10/11/12) y 10 ejercicios. Contenido general, no sacado de exámenes ni apuntes; pendiente de revisión. Datos en `notebook/uni-extra/oye.tsx` y `ej-oye.ts`; plantilla en `LeccionDatos.tsx`.

**Propuesta, sin aprobar todavía (25-12-2026).** Slug: `ondas-electromagnetismo`. Prefijo de claves: `oye`
(`oye1-01`, `oye2-01`…), libre en `notebook/registry.ts`; carpeta `notebook/uni-oye/`. Es la continuación de Mecánica y
Termodinámica (`uni-myt`) y sigue su mismo estilo.

Fuente: carpeta local «Ondas y electro» (46 archivos, fuera de git): exámenes de 2012 a 2026, cinco hojas de problemas con
solución, tres juegos de apuntes, un formulario y clases particulares resueltas.

## Qué se pregunta en el examen

**Revisado:** 23 convocatorias finales y 5 parciales o controles, casi todos con solución. Total de los finales: 222 preguntas.

| Formato | Convocatorias | Estructura |
| --- | --- | --- |
| Actual | mayo 2023, 2024 y 2026 | 8 cuestiones razonadas de 0,5 y 2 problemas de 2,25: **8,5 puntos, sin test** |
| Anterior | 2015 a enero de 2023 | 4 cuestiones de 0,5, 4 de test de 0,5 y 2 problemas de 2,25: 8,5 puntos |
| Con problemas de 2 | julio 2012 a junio 2014 | Igual, con problemas de 2: 8 puntos (julio de 2012, incompleto) |
| Primero | enero 2012 | Misma forma, con cuestiones y test de 0,25 y problemas de 1: 4 puntos |
| Excepción | mayo y junio de 2021 | 6 cuestiones de 0,5 y 5 problemas de 1: 8 puntos; la evaluación continua de mayo hacía solo una parte (5 puntos) |

- La **duración** no aparece en ningún enunciado. Tampoco se explica de dónde sale el resto hasta 10 (¿prácticas?).
- En 2026 **no se permite calculadora**, se pide la solución «en función de constantes universales» y añadir unidades (lo de las
  constantes, también en 2024). Los datos salen redondos. Por eso los ejercicios deben acabar en letras y, después, con los números sin operar constantes.
- El problema 1 suele ser de electrostática (carga, conductores o condensadores) y el 2, de campo magnético e inducción.

**Tipos de pregunta** (convocatorias en las que sale, de 23; una pregunta puede contar en dos filas):

| Tipo | n | Como problema | Tema |
| --- | --- | --- | --- |
| Circuito de continua (en 15 de las 20, con condensadores ya cargados): V entre dos puntos o carga | 20 | 2 | 3 |
| Condensadores: dieléctrico o chapa, con y sin batería, reparto de carga | 19 | 5 | 2 |
| Conductores: esferas y cortezas concéntricas, unidas por un hilo, a tierra o a una pila | 16 | 8 | 2 |
| Gauss: esfera, cilindro o lámina con carga en volumen, y potencial | 15 | 9 | 1 |
| Nivel de intensidad en dB y potencia de un foco | 13 | 0 | 7 |
| Doppler, incluido el eco | 12 | 0 | 7 |
| Fuerza sobre un conductor o una espira en B uniforme | 12 | 2 | 4 |
| Campo B de varios hilos rectos | 11 | 6 | 5 |
| Cargas puntuales: E, V, trabajo, tercera carga | 11 | 2 | 1 |
| Ley de Ampère: tubo, coaxial, cilindro | 9 | 3 | 5 |
| Partícula cargada: sentido de giro, radio, selector, aceleración | 9 | 2 | 4 |
| Momento sobre una espira | 9 | 3 | 4 |
| Fem con B(t), B(y, t) o espira que cambia de tamaño; ordenar fem | 9 | 7 | 6 |
| Oscilador amortiguado | 8 | 0 | 7 |
| Ondas estacionarias en una cuerda | 8 | 1 | 7 |
| B en el centro de arcos (Biot y Savart) | 8 | 2 | 5 |
| Espira rectangular junto a hilos rectos: flujo, fem y a veces fuerza total | 7 | 7 | 6 |
| Varilla o barra que se mueve | 7 | 4 | 6 |
| Función de onda y(x, t) | 6 | 2 | 7 |
| E o V de anillo, arco o hilo cargado | 6 | 0 | 1 |
| Signo de la corriente con un imán o una gráfica (Lenz) | 4 | 0 | 6 |
| Solenoide y espira que lo abraza | 4 | 1 | 6 |
| Toroide: B, L o M | 4 | 2 | 5 y 6 |

Dos o menos: resistividad como pregunta (aunque R = ρL/S se usa también en 3 problemas de inducción: mayo y junio de 2016 y enero
de 2023), trabajo entre equipotenciales, movimiento armónico sin rozamiento, circuito LC, partícula en E uniforme. En una sola convocatoria:
fem autoinducida suelta y circuitos justo al cerrar el interruptor. **La inducción entra en un problema en 19 de los 22 finales
que conservan los problemas.** El último oscilador amortiguado localizado es de mayo de 2021.

**Reparto de puntos en las 6 últimas** (mayo 2022 a mayo 2026; cada pregunta en un solo tema): tema 2, 24 %; tema 6, 20 %;
temas 1 y 5, 17 % cada uno; tema 7, 11 %; tema 4, 7 %; tema 3, 6 %. Son 51 puntos: es una tendencia, no una regla.

**Parciales: el reparto cambia.** No contienen ondas ni oscilaciones.
- Primer parcial: electrostática y corriente (temas 1 a 3 de aquí). 2022: 7 cuestiones de 1 punto (las de test restan 0,25) y un
  problema de 3. Control de 2026: dos problemas de 6 y 4 puntos, sin test.
- Segundo parcial: magnetismo e inducción (temas 4 a 6). 2018: 8 de test de 1 punto y un problema de 2. 2021: 2 cuestiones de 1,
  4 de test y 2 problemas de 2. Control de 2026: cuatro preguntas (2, 3, 3 y 2 puntos), sin test.
- El tema 7 solo sale en los finales vistos. En el catálogo: `term: 1` en los temas 1 a 3, `term: 2` en los 4 a 6 y ninguno en el 7.

### Qué es cada archivo dudoso
- Los siete `null*.pdf` son trozos de una misma recopilación resuelta. `null(5)`: enero 2012 y cuestiones de mayo 2012. `null`:
  julio 2012 (sin cuestiones) y enero 2013. `null(1)`: dos problemas (por el orden, de enero 2013; sin fecha) y mayo 2014.
  `null(2)`: junio 2014 y cuestiones de mayo 2015. `null(3)`: resto de mayo 2015 y casi todo junio 2015. `null(4)`: problemas de
  junio 2015 y mayo 2016. `null(6)`: final de mayo 2016 y junio 2016.
- **Falta por leer:** test y problemas de mayo 2012, cuestiones de julio 2012 y los enunciados de las preguntas 3 y 4 del test de
  enero 2012 (solo está la solución). Hay otro parcial de marzo de 2022 del que solo queda la resolución a mano: no se cuenta.
- **Duplicados:** mayo 2022 (docx y «resolucion-examen…», con las opciones del test en otro orden) y enero 2019 (dos PDF). «final-11-junio-2018»
  es en realidad de junio de 2019 y repite enero 2019 salvo una cuestión. «OyEResolucionEjercicios» está dentro de «Enunciados con
  resolución a mano». Clase 2 ⊂ Clase 2 y 3; Clase 5 y 6 ⊂ Clase 5, 6 y 7; Ondas 1 ⊂ Ondas 2.
- «parcial-de-ondas» no es un parcial: es un banco de unas 35 preguntas de test de magnetismo del aula virtual.

## ¿Tiene test? `theoryExam: "ninguna"`

Las tres convocatorias ordinarias más recientes que hay (2023, 2024 y 2026) y los controles de 2026 no llevan test, y el formato
actual pide razonar cada cuestión. Además, el test antiguo era de problemas cortos con opciones, no de teoría. **Matiz:** hubo test
hasta enero de 2023 y no tenemos ninguna extraordinaria posterior. Las preguntas de test antiguas se aprovechan como cuestiones
razonadas, sin opciones.

## Temas propuestos (7 temas, 47 lecciones)

Los apuntes traen seis: electrostática, corriente, magnetostática, campos variables, vibraciones y ondas. Cambios:
- **Electrostática se parte en dos.** Conductores y condensadores se resuelven con otro método y dan un problema entero.
- **Magnetostática se parte en dos:** sufrir un campo (fuerza y momento) y crearlo (Biot y Savart, Ampère).
- **Vibraciones y ondas se juntan:** son cuestiones cortas; solo dos problemas en 23 convocatorias, los dos de 2021.
- Se mantiene el orden de los apuntes, que respeta los parciales. Prioridad entre paréntesis: A alta, M media, B baja.

### 1. Campo y potencial eléctrico (A)
1. **Cargas puntuales** (A): sumar campos como vectores y hallar la carga o la distancia que anula E o F.
2. **Potencial y trabajo** (A): sumar potenciales sin vectores; W = q(V_A − V_B) y su signo.
3. **Hilos, anillos y arcos** (M): plantear dq y usar la simetría; V y E en el centro o en el eje.
4. **Flujo y teorema de Gauss** (A): elegir la superficie y escribir la carga encerrada, no la total.
5. **Gauss en esferas** (A): E dentro, en el hueco y fuera; densidad uniforme o ρ(r).
6. **Gauss en cilindros y láminas** (A): lo mismo con λ, ρ y σ; campo entre dos planos y fuerza sobre una carga.
7. **De E a V por tramos** (A): integrar región a región con V continuo; diferencia de potencial entre dos puntos.
8. **Superponer distribuciones** (M): dos esferas, o un hueco descentrado como carga negativa.

Fuera: dipolo, líneas de fuerza como teoría, equipotenciales más allá de «el trabajo no depende del camino».

### 2. Conductores y condensadores (A)
1. **El conductor en equilibrio** (A): E = 0, V constante y carga en cada superficie.
2. **Cortezas concéntricas** (A): repartir las cargas y calcular V sumando las capas.
3. **Pila, tierra y cable** (A): qué se conserva (Q) y qué se fija (V) en cada paso; el problema de examen encadenado.
4. **Esferas alejadas unidas** (A): igualar potenciales y repartir la carga.
5. **Condensador, series y paralelos** (A): C plano y cilíndrico; Q, V y energía de cada uno.
6. **Dieléctricos y chapas** (A): partir el condensador en capas; E en cada zona.
7. **Con batería o sin ella** (A): comparar C, Q, V, E y U antes y después; reconectar condensadores.

Fuera: polarización, D y teoría microscópica del dieléctrico.

### 3. Corriente continua y circuitos (A; tema corto)
1. **Resistencia y campo en el hilo** (M): R = ρL/S, J = E/ρ y dos hilos en serie.
2. **Potencia, series y paralelos** (M): resistencias equivalentes y ley de Joule.
3. **Pilas y mallas** (A): ley de Ohm generalizada, Kirchhoff y sentido real de la corriente.
4. **Diferencia de potencial entre dos puntos** (A): recorrer un camino con los signos bien puestos y comprobar por otro.
5. **Condensador cargado en un circuito** (A): quitar su rama, hallar I y después su carga y su signo. Nota de una hoja: recién
   cerrado el interruptor, el condensador descargado es un cable y la bobina, un corte.

Fuera: velocidad de deriva, temperatura, facturación y la curva RC completa (está en la hoja, no en los finales vistos).

### 4. Fuerza magnética (M)
1. **Fuerza de Lorentz** (A): producto vectorial, signo de la carga y hacia dónde se desvía.
2. **Trayectoria circular** (A): sentido de giro, radio, tiempo y campo que hace falta.
3. **Campos E y B juntos** (M): partícula que no se desvía; aceleración.
4. **Fuerza sobre un conductor** (A): F = I L × B con el vector que une los extremos; espira cerrada en B uniforme, F = 0.
5. **Momento sobre una espira** (A): m = N I S con su sentido, M = m × B, eje de giro y posición final.

Fuera: efecto Hall, ciclotrón, hélice y materiales magnéticos.

### 5. Fuentes del campo magnético (A)
1. **Campo de un hilo** (A): módulo y dirección con la regla de la mano derecha.
2. **Varios hilos** (A): superponer vectores en un punto; tercera corriente que anula B.
3. **Arcos y espiras** (A): Biot y Savart; un tramo recto que apunta al centro no aporta.
4. **Ley de Ampère: cilindro, tubo y coaxial** (A): corriente encerrada en cada región.
5. **Solenoide y toroide** (A): B dentro y fuera; número de espiras.
6. **Fuerza entre corrientes** (M): entre hilos paralelos y total sobre una espira junto a un hilo.

### 6. Inducción electromagnética (A)
1. **Flujo magnético** (A): signo de S, B uniforme y espira mayor que el solenoide (solo cuenta el área con campo).
2. **Faraday y Lenz** (A): fem de B(t) y sentido, paso a paso; imán que entra y sale; leer una gráfica B(t).
3. **Varilla que se mueve** (A): fem, corriente, fuerza, potencia y qué extremo está a más potencial.
4. **Espira que entra, sale o cambia de tamaño** (A): ordenar fem; bucle que se cierra; B(t) y área variable a la vez.
5. **Flujo de un hilo sobre una espira** (A): dividir en franjas e integrar; el logaritmo.
6. **Fem en la espira junto al hilo** (A): I(t) o espira que se aleja; corriente, sentido y fuerza total.
7. **Campo que cambia con la posición, B(y, t)** (M): flujo integrando y fuerza en cada lado.
8. **Autoinducción e inducción mutua** (A): L y M de solenoide y toroide; energía. Una hoja de circuito LC (B).

Fuera: Maxwell, corriente de desplazamiento, corriente alterna (RLC) y curva RL; no salen en ningún final revisado.

### 7. Oscilaciones y ondas (A por frecuencia; M por puntos)
1. **Movimiento armónico simple** (M): A, ω y φ a partir de una gráfica o de las condiciones iniciales.
2. **Oscilador amortiguado** (M): de T y de la relación de amplitudes a γ, b y k; amortiguamiento crítico.
3. **La onda viajera** (A): leer y escribir y(x, t); sentido, velocidad de la onda y del punto.
4. **Ondas en una cuerda** (M): v = √(T/μ) y gráficas en x y en t.
5. **Ondas estacionarias** (A): suma de dos ondas, nodos, armónicos y tensión.
6. **Intensidad y decibelios** (A): foco puntual, varios focos y distancia máxima.
7. **Doppler** (A): un solo criterio de signos; emisor y receptor en movimiento.
8. **Doppler con eco** (M; sale en 2 de 23, la última en mayo de 2023): la pared como receptor y después como emisor.

Fuera: péndulo físico, oscilación forzada y resonancia (solo en la hoja), óptica, clasificación de las ondas (una línea).

## Cómo se diseña en la web

- **Lección:** la receta de `algebra-temario.md` y `uni-myt`: 5 hojas, con 3 de explicación, una de «Cómo se calcula» (en letras y
  sin números) y una de reto solo si el dibujo ayuda. Sin reto: 1.3, 3.1, 6.7. Sin preguntas de teclear el resultado.
- **Ejercicios resueltos: la parte principal.** Primero la ecuación en símbolos, luego con números, y las dudas del tutor en
  `src/lib/tutor/dudas/uni-oye<N>.ts`. Agrupados por tipo de pregunta de la tabla, con figura casi siempre.
- **Sin sección de test ni simulacro de test.** Un simulacro con el formato actual (8 cuestiones y 2 problemas) sería útil, pero no
  existe esa sección para asignaturas de problemas: véase «Decisiones».
- SVG técnico estilo Máquinas Eléctricas, pocos elementos por paso, arrastrar antes que deslizadores. Solo escritorio.
- Colores fijos en los 7 temas: un color para E, otro para B, otro para F y otro para I; carga + y − siempre igual.

### Piezas por crear (en `notebook/uni-oye/`)
1. **`campo.tsx`, imprescindible (temas 1, 4 y 5).** Cargas o hilos vistos de frente en un plano. Se arrastra una fuente o el punto P y
   se ven sus flechas y la suma; se cambia el signo o el sentido con un clic. Reto típico: colocar la tercera fuente para que la suma
   sea nula. Sin mapa de cientos de flechas.
2. **`capas.tsx`, imprescindible (temas 1, 2 y 5).** Corte de esferas, cilindros o tubos concéntricos con un radio que se arrastra:
   marca la carga o la corriente encerrada y recorre la gráfica E(r), V(r) o B(r). La misma pieza explica Gauss y Ampère. En
   conductores, muestra las cargas de cada superficie y los estados «aislado», «a tierra» y «con pila».
3. **`espira.tsx`, imprescindible (temas 4, 5 y 6).** Espira, varilla en raíles y espira junto a un hilo, con el flujo rayado por franjas,
   flecha de corriente inducida que se elige y vectores F en cada lado; más una vista 3D fija para el momento.
4. **`onda.tsx`, necesaria (tema 7).** Dos gráficas enlazadas, y(x) en un instante e y(t) en un punto: se arrastra el instante o el punto.
   Modos: viajera (sentido), dos ondas opuestas y su suma, y armónicos de una cuerda. El amortiguado usa la misma gráfica con su
   envolvente. Doppler: frentes de onda con emisor y receptor que se arrastran.
5. **`circuito.tsx` (tema 3).** Símbolos con condensador y pila ideal, y un recorrido de A a B que se marca tramo a tramo sumando los
   saltos de potencial.

### Reutilizable (rutas desde `src/components/lesson/notebook/`; comprobado que existen)
- `uni-calc/grafica.tsx`: `Grafica`, `Curva`, `Punto`, `ArrastreX` y `AreaEntre` para E(r), B(r), ondas y flujo por franjas.
- `uni-myt/escenas.tsx` (`Fuerza`, `Muelle`, `Bloque`, `Cuerda`, `Rampa`) y `uni-myt/dibujo.tsx` (`Lienzo`, `T`, `FlechaPx`).
  `uni-myt/B07Muelles.tsx` ya explica el muelle: el amortiguado parte de ahí.
- `uni-me/dibujo.tsx` (`Core`, `Coil`, `Arrow`), `uni-me/L01Flujo.tsx` (flujo en un núcleo) y `uni-me/fasores.tsx`; los fasores no hacen falta.
- `fis2b/magnetico.tsx` (`FieldGrid`, `WireEnd`: × y •), `fis2b/electrico.tsx` (`Charge`) y `fis2b/ondas.tsx` (`curvePath`). Lecciones de
  referencia: `L07Coulomb`, `L08Gauss`, `L09PotencialElectrico`, `L12Lorentz`, `L13Selector`, `L14Conductor`, `L15CampoHilo`,
  `L16FuerzaCorrientes`, `L17Flujo`, `L18FaradayLenz`, `L19Varilla`, `L25EcuacionOnda`, `L27Estacionarias`, `L28NivelSonoro` y `L30Doppler`. Valen como
  idea de escena; el nivel y los retos deben ser nuevos.
- `fq3/circuito.tsx` (`Battery`, `Resistor`, `Meter`, `Wire`): base de los símbolos; falta el condensador, que ya está en
  `tec2b/electricas.tsx` (`Conden`, con `Resis`, `Hilos` y `Nudo`).
- `ejercicios/espacio.tsx` (`Ejes3D`, `Arrow3`, `Poly`) para espiras y cubos en 3D.

## Fuentes de teoría

| Fuente | Qué trae | Uso |
| --- | --- | --- |
| Apuntes III (inglés, 23 pág.) | Los 6 temas, ordenados y con figuras | La más completa: guion; traducir y recortar |
| Apuntes a mano de 16 pág. | Temas 1, 2, 3, 4 y 6; falta vibraciones | Lo mínimo que se usa; buen resumen |
| Apuntes I | Temas 1, 3, 4 y 6; **faltan 2 (corriente) y 5 (vibraciones)** | Notas de clase; magnetismo e inducción |
| Hojas de problemas | 91 problemas con solución en 5 hojas | Base del banco |
| Clases y «Ondas 2» | Preguntas de examen resueltas paso a paso | Contraste de soluciones |
| Formulario | 3 páginas; sin vibraciones | Lista de fórmulas que hay que saber usar |

Lo que falta en Apuntes I está en Apuntes III (capítulos 2 y 5), en las hojas 2 y 5, en «Clase 4» (circuitos) y en «Ondas 2» (amortiguado).

## Banco de ejercicios (aproximado)

Preguntas de examen (finales, quitando la repetición de junio 2019, y parciales) más problemas de hoja. Hay más repeticiones parciales.

| Tema | Examen | Hoja | Objetivo por tema |
| --- | --- | --- | --- |
| 1. Campo y potencial | ~37 | 13 | 35–40 |
| 2. Conductores y condensadores | ~37 | 10 | 35–40 |
| 3. Circuitos | ~24 | 17 | 25 |
| 4. Fuerza magnética | ~27 | ~10 | 25–30 |
| 5. Fuentes de B | ~34 | ~10 | 35 |
| 6. Inducción | ~36 | 15 | 40 |
| 7. Oscilaciones y ondas | ~45 | 16 | 40 |

Muchas figuras de circuitos y espiras solo están en imagen: hay que redibujarlas mirando el original. En `source`, solo «Examen
final», «Examen parcial» u «Hoja de problemas; n».

## Errores de las fuentes que no hay que copiar

- **Mayo 2019, cuestión de la onda.** La gráfica en x = 0 parte de 0 y sube. La solución oficial, y = 0,1 sen 2π(x − 5t), da en x = 0
  −0,1 sen 10πt, que baja. Lo correcto es y = 0,1 sen 2π(5t − x), como en «Ondas 2».
- **Hoja 4, problema 15 (RLC).** C = 100 mF debe ser 100 µF: X_C = 18,85 + 7,71 = 26,56 Ω y C = 1/(2π·60·26,56) ≈ 99,9 µF.
- **Hoja 5, problema 5.** Llama γ a 0,045 kg/s, pero eso es b. Con un 1 % de pérdida por ciclo, γ = −ln 0,99/(2T) ≈ 0,0113 s⁻¹ y
  b = 2mγ ≈ 0,045 kg/s. En los problemas 6 y 7, γ sí va en s⁻¹. **Aquí: F = −bv y γ = b/2m, siempre.**
- **Apuntes de 16 páginas:** dicen que en las ondas longitudinales el movimiento es perpendicular a la propagación; es paralelo.
  También que la fuerza sobre una espira cerrada es «siempre nula»: solo si B es uniforme. Junto a un hilo recto no lo es, y se pregunta.
- **Mayo 2019, potencial de la corteza:** aparece un «81 V» suelto; el resultado es 9·10⁹ · 8·10⁻⁹/0,09 = 800 V.
- **Mayo 2022, altavoces:** la solución escribe «menor que 250 dB»; el límite es 80 dB (4 altavoces dan 79,4 dB).
- **Julio 2020, test 3 (espiral que se cierra):** la clave es E, pero la propia solución admite D (carga negativa que frena). No usar tal cual.

No se han revisado todas las soluciones manuscritas: cada ejercicio se recalcula al pasarlo a la web.

## Orden de producción

1. Tema 1 con `campo.tsx` y `capas.tsx`. 2. Tema 2, el de más puntos recientes, con las mismas piezas. 3. Tema 3, corto; con él
queda completo el primer parcial. 4. Temas 4 y 5. 5. Tema 6 con `espira.tsx`; segundo parcial completo. 6. Tema 7 con `onda.tsx`.
El tema 7 no depende de los demás: si el final está cerca, puede adelantarse tras el 3 porque da cuestiones rápidas.

## Decisiones pendientes del usuario

1. **Índice de 7 temas** en lugar de los 6 de los apuntes. Recomendación: aprobarlo.
2. **Sin test** (`"ninguna"`), aunque lo hubo hasta enero de 2023. Recomendación: sí, salvo que sepas que tu convocatoria lo lleva.
3. **Simulacro de problemas** (8 cuestiones y 2 problemas con la solución oculta). Es una función nueva que serviría también para
   Mecánica y Termodinámica. Recomendación: dejarlo para después de los temas.
4. **Transitorios RC y RL, alterna y oscilación forzada:** están en las hojas (la curva RL, solo en los apuntes), no en los finales vistos (salvo los instantes inicial y
   final de 2021). Recomendación: fuera; confirmar si se piden en prácticas o controles.

# Máquinas Eléctricas (3.º) — temario deducido de los problemas

Fuente: `Apuntes/Máquinas eléctricas/` (local, fuera de git). No hay diapositivas: el temario sale de
leer **cada problema** de los apuntes (clase y propuestos), los parciales resueltos y los tests.

## En la plataforma

- Sección propia: `/universidad` (marca University), catálogo en `src/content/university/catalog.ts`
  (asignatura → temas → lecciones; cada lección apunta a una libreta del registro).
- Lecciones en formato libreta (`docs/cuaderno-libreta.md`), en `src/components/lesson/notebook/uni-me/`,
  claves `me1-01`…; modelo puro y corrección de retos en `uni-me/transformador.ts`; test
  `src/tests/unit/lesson/notebook-uni-me1.test.tsx`.
- **Tema 1 hecho (07-12-2026):** 9 lecciones (flujo y espiras, ensayos, caída de tensión, tomas, rendimiento,
  trifásicos y cortocircuito, paralelo, por unidad, calentamiento).
- **Tema 2 hecho (07-12-2026):** 5 lecciones `me2-01`…`me2-05` (`uni-me/G01Maquina` … `G05Estabilidad`):
  máquina síncrona y polos, circuito y diagrama fasorial, P y Q, transformador y línea, motor y límite de
  estabilidad. Modelo en `uni-me/sincrona.ts` (p.u., U en el eje: altura de E₀ ∝ P, avance ∝ Q); dibujo común
  en `uni-me/fasores.tsx`; test `notebook-uni-me2.test.tsx`.
- **Tema 3 hecho (07-12-2026):** 5 lecciones `me3-01`…`me3-05` (`uni-me/M01Campo` … `M05Conexion`):
  campo giratorio y deslizamiento, circuito equivalente y curva par–velocidad, balance de potencias,
  característica lineal y tensión, estrella/triángulo y arranque (con 50/60 Hz, entrehierro e inversión de fases).
  Modelo en `uni-me/asincrona.ts` (motor de 400 V, 4 polos: R₁ 0,4, X₁ 1, R′₂ 0,35, X′₂ 1, Xμ 30 Ω); dibujo
  común en `uni-me/motor.tsx`; test `notebook-uni-me3.test.tsx`.
- **Ejercicios del Tema 3 (07-12-2026):** 8 problemas resueltos, uno por tipo (3.1–3.8), en
  `notebook/ejercicios/uni-me/MotoresIEjercicios.tsx`.
- **Tema 4 hecho (07-12-2026):** 6 lecciones `me4-01`…`me4-06` (`uni-me/W01Capacidad` … `W06Turbina`):
  diagrama de capacidad, potencia y fp nominales (regulador de tensión), perder una línea y redes débiles,
  SCIG, DFIG y turbina eólica (Cp–λ con la curva típica sin ángulo de pala). Modelo en `uni-me/generadores2.ts`;
  plano P–Q común en `uni-me/capacidad.tsx`; test `notebook-uni-me4.test.tsx`.
- **Tema 5 hecho (07-12-2026):** 6 lecciones `me5-01`…`me5-06` (`uni-me/V01Variador` … `V06Vectorial`):
  variador U/f (rectas paralelas, arranque y frenado), variador con estrella/triángulo hasta 87 Hz y ventilador
  (con nota del motor Dahlander), motor síncrono (curvas en V), corrección del factor de potencia, grupo motor de
  inducción con variador → generador síncrono, y control vectorial (I_d = 0, par con I_q). Modelo en
  `uni-me/motores2.ts`: motor de 4 polos con característica lineal y 75 r/min de retraso a par nominal
  (1 425 r/min), para que las rectas se vean inclinadas; el grupo usa su propio motor (1 460 r/min).
  Test `notebook-uni-me5.test.tsx`.
- **Ejercicios del Tema 5 (07-12-2026):** 6 problemas resueltos, uno por tipo (5.1–5.6), en
  `notebook/ejercicios/uni-me/MotoresIIEjercicios.tsx`.
- **Ejercicios del Tema 4 (07-12-2026):** 7 problemas resueltos, uno por tipo (4.1–4.7), en
  `notebook/ejercicios/uni-me/GeneradoresIIEjercicios.tsx`. El 4.4 se plantea como red débil
  (ΔU ≈ (R·P + X·Q)/U en el punto de conexión).
- **Ejercicios del Tema 2 (07-12-2026):** 7 problemas resueltos, uno por tipo (2.1–2.7), en
  `notebook/ejercicios/uni-me/GeneradoresIEjercicios.tsx`. Se añadió el trazo a mano de δ en `hand-math.tsx`.
- **Ejercicios del Tema 1 (07-12-2026):** 9 problemas resueltos en pizarra, uno por tipo (1.1–1.9), en
  `notebook/ejercicios/uni-me/TransformadoresEjercicios.tsx`; ruta `/universidad/<asignatura>/<tema>/ejercicios`
  (mapa `EXERCISE_BOOKS` en su `page.tsx`). No pasan por `ejercicios/registry.ts`, que es del currículo de School.
  Para la pizarra se añadieron los trazos a mano de ε, φ, η, Ω y ∥ en `hand-math.tsx`.
- **Ejercicios del Tema 1 desde los apuntes (12-12-2026):** los ejercicios propios se sustituyen por los 21 problemas de los
  PDF de la asignatura (clase A.1–A.6, propuestos A.1–A.8 y extra 1–5, 9 y 10), en `uni-me/TransformadoresApuntes.tsx`,
  con enunciado literal, apartados (`part`), esquema (`trafos-apuntes-figuras.tsx`) y erratas corregidas en notas. Cada
  ejercicio lleva su `kind` (tipo de problema: los que se resuelven con el mismo esquema), que agrupa la lista de la
  práctica en secciones contraíbles. Monofásicos y trifásicos irían en tipos distintos; los 21 son trifásicos.
- **Ejercicios del Tema 2 desde los apuntes (12-12-2026):** los 12 ejercicios propios de Generadores I se sustituyen por los 8 problemas de `Primer parcial/B. Generadores.pdf` (clase B.1–B.3 y propuestos B.1–B.5) en `GeneradoresApuntes.tsx`, con enunciado literal, apartados, esquema por fase (`generadores-apuntes-figuras.tsx`), dudas en `uni-me2.ts` y dos tipos: generador conectado directamente a la red y generador unido a la red por transformador o línea. Erratas avisadas en nota: clase B.1 (Q_b = −0,2 pu) y propuestos B.1 (1,006∠6,4°).
- **Ejercicios del Tema 3 desde los apuntes (12-12-2026):** los 13 ejercicios propios de Motores I se sustituyen por los 12 problemas de `Primer parcial/C. Motores.pdf` (clase C.1–C.5 y propuestos C.1–C.7) en `MotoresApuntes.tsx`, con esquemas en `motores-apuntes-figuras.tsx` (circuito equivalente, característica mecánica recta y placa), dudas en `uni-me3.ts` y cuatro tipos: circuito equivalente, balance de potencias, característica mecánica recta y arranque. Erratas avisadas en nota: clase C.1 (I_m = 5,6 A), clase C.5 (12,1 A en estrella a 400 V), propuestos C.2 (P_cu con n2/n), C.6 (116,06 kW) y C.7 (0,348 kW).
- **Ejercicios del Tema 4 desde los apuntes (12-12-2026):** los 13 ejercicios propios de Generadores II se sustituyen por los 15 problemas de `Segundo parcial/D` (clase D.1–D.3 y D.5–D.10; propuestos D.1–D.6) en `GeneradoresIIApuntes.tsx`, con esquemas reutilizados (`cadena`, `motorEq` y `placa`), dudas en `uni-me4.ts` y tres tipos: excitación y límites, generador unido a la red por líneas o transformador, y generadores de inducción eólicos. La hoja «E.4» de `Clase D.pdf` es del tema 5 y no entra. Erratas avisadas en nota: clase D.1 (0,82 → 0,53), D.7 (η = 87 %, par en N·m), D.9 (P_RSC), D.10 (hexapolar → 4 polos); propuestos D.1 (43,3 %), D.3 (I ≈ 0,805) y D.6 (ángulo medido en bornes: 0,72).
- **Ejercicios del Tema 5 desde los apuntes (12-12-2026):** los 12 ejercicios propios de Motores II se sustituyen por los 9 problemas de `Segundo parcial/E/Propuestos E.pdf` (E.1–E.8) y el de clase E.4 que está en `Segundo parcial/D/Clase D.pdf`, en `MotoresIIApuntes.tsx`, con esquemas `curva` y `cadena`, dudas en `uni-me5.ts` y tres tipos: variador U/f con flujo nominal, cambio de conexión y carga de par cuadrático, y motor síncrono en la red. Los apartados en gris de los apuntes (resueltos en el tema 3) se repasan con una nota. Erratas avisadas: E.2 (P_mi = 45 kW; 320 V, no Hz), E.6 (rótulo 230 V del dibujo), E.8 (0,77 pu y 88,8 A frente a 0,796 pu del libro; 0,884 inductivo, no capacitivo) y clase E.4 (la resolución manuscrita es de otro problema).
- **Problemas de repaso (12-12-2026):** los problemas de los exámenes de los parciales (`Primer parcial/Abril 2021 P1.pdf`, `Primer parcial/Mayo 2021 P1.pdf` y `Segundo parcial/Examenes 2019 (1).pdf`) entran como ejercicios normales en el tema y el tipo que les toca, con origen «Problemas de repaso; N» (nunca «examen»): tema 1 +2 (tomas de regulación), tema 2 +2 (generador con transformador), tema 3 +3 (balance de potencias y nuevo punto en la recta), tema 4 +1 (generador con transformador) y tema 5 +1 (variador). `1 parcial.pdf` y `2 parcial.pdf` son recopilaciones de los apuntes y no añaden nada. Erratas avisadas en nota: z_cc 5 % → 6 % (Mayo #1), 0,7984 → 0,794 (Mayo #2), 60/1500 → 60/1440 (2019 P1 #2), E_0 1,7895 pu y 413 V → 1,746 pu y 403 V (Abril #2), I_n 94,5 → 96,1 A (2019 P2 #2).
- **Preguntas de test de repaso (12-12-2026):** las preguntas de los PDF de test (`Preguntas de test_trafos_y_generalidades.pdf`, `_sincronas.pdf`, `_asincronas.pdf`, `examen-diciembre-2010`, `METIMay19Q.pdf` y `METIJun19Q.pdf`) se añaden detrás de las propias de cada tema en `src/content/university/tests/maquinas-electricas/tema-N-repaso.ts` (ayudantes en `repaso.ts`): tema 1 +45, tema 2 +12, tema 3 +17, tema 4 +4 y tema 5 +15. Una sola pregunta por idea: se quitaron las que se resuelven con el mismo razonamiento que otra (nueva o propia), aunque cambien los números. Fuera: las de máquinas de continua, TG13-2 (la respuesta marcada es incorrecta), TG13-8 (ambigua), S5-3 y S12-6 (respuesta dudosa), S2-3 y A7-3 (ambiguas); las fotos de mayo 2021 solo tienen respuestas. Las de 2019 no traen solución: están resueltas a mano.
- **Reorganización (07-12-2026): teoría en lecciones, números en ejercicios, test aparte.**
  - Cada lección explica la teoría y termina con una página **«Cómo se calcula · fórmula y proceso»**
    (`WorkedSteps` con id `-calculo`): los pasos en símbolos, sin datos numéricos. El ejemplo numérico que
    antes estaba ahí pasó al libro de ejercicios del tema. Ejercicios por tema ahora: 18 / 12 / 13 / 13 / 12.
  - Teoría que solo sale en preguntas de test, añadida como páginas nuevas: núcleo de chapa y corriente de
    conexión (`me1-01`), flujo de dispersión (`me1-03`), refrigeración ONAN/ONAF (`me1-09`), regulador de
    tensión (`me2-03`), campo giratorio por bobinas fijas o imán movido y devanados distribuidos/armónicos
    (`me3-01`), U/f y saturación (`me5-01`), por qué el síncrono no arranca solo (`me5-03`).
  - Lecciones nuevas solo de teoría (sin reto): `me1-10` grupos de conexión (índice horario, Dyn y zigzag,
    banco en V, autotransformador), `me2-06` construcción y ensayos de la síncrona (macizo o de chapa, forma
    de onda, amortiguador y oscilaciones pendulares, vacío y cortocircuito, característica reactiva y Potier),
    `me3-06` construcción y placa del motor (jaula o bobinado, deslizamiento y rendimiento, corriente de vacío y
    entrehierro, refrigeración e IP, tamaño constructivo), `me5-07` motor universal y Dahlander.
  - **Test**: preguntas originales de 4 opciones en `src/content/university/tests/maquinas-electricas.ts`
    (98 en total, 15–22 por tema), cada una con explicación y enlace a la lección. Rutas
    `/universidad/<asignatura>/<tema>/test` (una a una, corrección inmediata, repetir las falladas) y
    `/universidad/<asignatura>/simulacro` (20 al azar, +0,5 acierto, −0,17 fallo, en blanco 0; nota sobre 10).
    Componentes en `src/components/university/test-quiz.tsx`; test `src/tests/unit/lesson/university-test.test.tsx`.
- Las coordenadas que salen de funciones trigonométricas se redondean con `q()` (`uni-me/dibujo.tsx`):
  si no, el servidor y el navegador difieren en el último decimal y falla la hidratación.

## Estructura: tema = función (transformador / generador / motor); dentro, máquina síncrona o asíncrona

| Tema | Parcial | Máquina síncrona | Máquina asíncrona (de inducción, jaula de ardilla) |
|---|---|---|---|
| Tema 1. Transformadores | 1.º | — | — |
| Tema 2. Generadores I | 1.º | **Generador síncrono en red** (todo el tema) | — |
| Tema 3. Motores I | 1.º | — | **Motor de inducción** (todo el tema) |
| Tema 4. Generadores II | 2.º | Generador síncrono: límites, cos φ nominal, red débil | **Generadores de inducción para eólica: SCIG y DFIG** |
| Tema 5. Motores II | 2.º | **Motor síncrono** (corrección del factor de potencia) | Motor de inducción con variador de frecuencia y grupos motor-generador |

## Qué añade cada tema II respecto al I

- **Generadores I → II.** I: generador síncrono en red (P, Q, Eo, δ; turbina y excitación; línea o
  transformador por medio), siempre «qué pasa si…». II añade: **límites y dimensionado** (Eo máx, Q máx,
  potencia y cos φ nominales: «cuánto puede dar»), **redes no ideales** (perder una línea, red aislada)
  y **generadores asíncronos eólicos** (SCIG, DFIG).
- **Motores I → II.** I: motor de inducción conectado directamente a la red, frecuencia fija (circuito equivalente,
  balance, característica lineal, tensión, Y/Δ). II añade: **variador de frecuencia U/f**, **motor
  síncrono** (corrección del factor de potencia), **grupos motor-generador con variador** y control vectorial.
- Prueba: el 1.er parcial de abril 2021 ya tiene un motor de inducción que mueve un generador síncrono, pero a 50 Hz
  fijos; en los del 2.º parcial (2019, 2020) el mismo montaje lleva variador.

## Tipos de problema de cada tema

Numeración propia de la plataforma. Los problemas son **originales**: mismo tipo de ejercicio que en los
apuntes, pero con enunciado, datos y resolución nuevos; no se copia ni se cita la numeración de los apuntes.

### Tema 1 — Transformadores
| N.º | Tipo de problema |
|---|---|
| 1.1 | Ensayos de vacío y cortocircuito → circuito equivalente, tensión de alimentación, rendimiento, corriente de cortocircuito y rendimiento máximo |
| 1.2 | Ensayo de cortocircuito no normalizado; caída de tensión con carga inductiva y capacitiva (efecto Ferranti) |
| 1.3 | Impedancia de cortocircuito en ohmios a partir de un punto de carga |
| 1.4 | Elección de la toma de regulación para obtener una tensión; corriente con otra toma |
| 1.5 | Rendimiento y potencias absorbidas en un punto de carga |
| 1.6 | Cortocircuito en bornes: corriente por cada devanado según la conexión (Dy, Yd) |
| 1.7 | Dos transformadores en paralelo: reparto de carga y potencia máxima del conjunto |
| 1.8 | Red → transformador → línea → transformadores en paralelo, en valores por unidad |
| 1.9 | Transformador que alimenta un motor de inducción |

### Tema 2 — Generadores I (generador síncrono)
| N.º | Tipo de problema |
|---|---|
| 2.1 | Generador en red de potencia infinita: Eo, δ, P y Q |
| 2.2 | Cambios de excitación con la potencia de la turbina constante (y al revés); inductivo frente a capacitivo |
| 2.3 | Generador conectado a la red a través de una línea: tensión y reactiva en bornes |
| 2.4 | Generador + transformador elevador: factor de potencia en la red y en bornes |
| 2.5 | Red de potencia de cortocircuito finita (equivalente Thévenin) |
| 2.6 | Máquina síncrona que pasa a funcionar como motor: excitación para ceder o absorber Q |
| 2.7 | Límite de estabilidad estática: mínima excitación antes de perder el sincronismo (δ = 90°) |

### Tema 3 — Motores I (motor de inducción de jaula)
| N.º | Tipo de problema |
|---|---|
| 3.1 | Circuito equivalente y Thévenin: par, corriente y potencia para un deslizamiento; arranque directo |
| 3.2 | Balance de potencias: rendimiento, pérdidas, velocidad nominal |
| 3.3 | Característica lineal: velocidad y corriente con otra carga (par y corriente ∝ deslizamiento) |
| 3.4 | Cambio de tensión de alimentación (M ∝ U²·n₂) con carga de par constante o cuadrático |
| 3.5 | Conexión estrella o triángulo; par y corriente de arranque con la hoja de catálogo |
| 3.6 | Placa de características: potencia y corriente a plena y media carga |
| 3.7 | Más entrehierro: corriente magnetizante y factor de potencia |
| 3.8 | Motor de 60 Hz usado a 50 Hz con el mismo flujo: nuevos valores nominales |

### Tema 4 — Generadores II
| N.º | Máquina | Tipo de problema |
|---|---|---|
| 4.1 | Síncrona | Q máxima sin sobrecargar el inducido ni el inductor (Eo máx) |
| 4.2 | Síncrona | Elección de la potencia y el factor de potencia nominales |
| 4.3 | Síncrona | Generador conectado a la red por dos líneas: ¿pierde el sincronismo al abrir una? |
| 4.4 | Síncrona | Grupo electrógeno en red aislada: límite de tensión en el punto de conexión |
| 4.5 | Asíncrona | Generador de inducción de jaula (SCIG) en eólica: velocidad, potencia, factor de potencia, reactiva necesaria |
| 4.6 | Asíncrona | Generador doblemente alimentado (DFIG): potencia y frecuencia del convertidor del rotor |
| 4.7 | Asíncrona | DFIG con turbina: velocidad específica, multiplicadora, tensión del convertidor del rotor |

### Tema 5 — Motores II
| N.º | Máquina | Tipo de problema |
|---|---|---|
| 5.1 | Asíncrona | Variador U/f: frecuencia y tensión para una velocidad y un par |
| 5.2 | Asíncrona | Par de arranque a baja frecuencia con flujo constante |
| 5.3 | Asíncrona | Variador combinado con cambio estrella o triángulo y carga de par cuadrático |
| 5.4 | Síncrona | Motor síncrono en red: P, δ, Q y factor de potencia |
| 5.5 | Síncrona | Mejorar el factor de potencia de una instalación con un motor síncrono; efecto de cambiar Eo |
| 5.6 | Asíncrona + síncrona | Motor de inducción con variador que mueve un generador síncrono conectado a la red (tipo examen) |

## Teoría que hay que explicar (solo el núcleo)

Núcleo = lo que sale en el material de tu grado: problemas de clase y propuestos, parciales, tests de mayo y junio 2019
(`METIMay19Q.pdf`, `METIJun19Q.pdf`) y test de mayo 2021. Los tests de StuDocu (Oviedo 2010/2013/2014)
mezclan otro grado: solo se aprovecha lo que coincide.

### Tema 1. Transformadores
1. Circuito magnético y saturación; Φ = U/(4,44·f·N); corriente magnetizante frente a espiras y tomas.
2. Circuito equivalente, ensayos (también no normalizados), impedancias en ohmios desde cada lado.
3. Caída de tensión Δu = c·(ε_Rcc·cos φ ± ε_Xcc·sen φ), efecto Ferranti; tomas de regulación.
4. Rendimiento y rendimiento máximo; cortocircuito en bornes; corriente por bobina en Y/D (Dyn11).
5. Paralelo: tomas compatibles, reparto c_A·ε_ccA = c_B·ε_ccB, potencia máxima, caída con varios en paralelo.
6. Valores por unidad con varios transformadores y una línea.
7. Calentamiento (tests 2019, vale para cualquier máquina): altitud > 1000 m, temperatura ambiente, clase térmica, sobrecargas cortas.

El tema 1 es un tema único de transformadores en general (monofásicos y trifásicos), sin parte I/II. El campo
giratorio no va aquí: se explica en el tema 3, donde lo usa el motor de inducción.

### Tema 2. Generadores I — generador síncrono en red
1. Rotor cilíndrico y polos salientes; tamaño hidráulico frente a turbo.
2. Circuito Eo – jXs – U por fase y en por unidad; diagrama fasorial.
3. P = Eo·U·sen δ / X y Q = (Eo·U·cos δ − U²)/X; la turbina fija P, la excitación fija Q.
4. Línea, transformador y red de potencia de cortocircuito finita entre el generador y la red infinita (U_b, Q_b = Q + X·I²).
5. Funcionamiento como motor; límite de estabilidad estática δ = 90°.

### Tema 3. Motores I — motor de inducción de jaula
1. Campo giratorio (devanado trifásico con corrientes trifásicas, o devanado con continua que gira), n₁ = 60f/p, deslizamiento, frecuencia rotórica.
2. Circuito equivalente y Thévenin; par y corriente; arranque directo.
3. Balance de potencias (P_cu2 = s·P_a) y rendimiento; placa de características y hoja de catálogo.
4. Característica lineal: M y I ∝ n₂; cambio de tensión (M ∝ U²·n₂); carga de par constante o cuadrático.
5. Conexión Y/Δ y arranque estrella-triángulo; entrehierro; 50/60 Hz con el mismo flujo; inversión de fases.

### Tema 4. Generadores II
**Síncrono**
1. Límites del inducido (I_n) y del inductor (Eo_máx a partir del cos φ nominal); Q máxima para cada P.
2. Elección de la potencia y el cos φ nominales; regulador de tensión (actúa sobre la corriente rotórica).
3. Pérdida de una línea y estabilidad estática; red aislada o débil (grupo diésel, relación de cortocircuito).

**Asíncrono (eólica)**
4. SCIG: generador de inducción con s < 0, P y Q intercambiadas con la red, reactiva que hay que aportar.
5. DFIG: potencia por el estátor y por el convertidor del rotor (P_RSC = s·P_estátor), frecuencia rotórica s·f, tensión del RSC.
6. Turbina eólica: velocidad específica (TSR), multiplicadora, P ∝ v³.

### Tema 5. Motores II
**Asíncrono**
1. Variador U/f (flujo constante): rectas paralelas, f y U para una velocidad, arranque a baja frecuencia, frenado al bajar f.
2. Combinar variador con cambio Y/Δ y cargas de par cuadrático.
3. Grupos motor de inducción → generador síncrono (examen tipo).
4. Motor Dahlander (test mayo 2021).

**Síncrono**
5. Motor síncrono en red infinita: P, δ, Q; sobreexcitado → cede Q.
6. Corrección del factor de potencia de una instalación con un motor síncrono; condensador síncrono.
7. Control vectorial (test mayo 2021): máximo par por amperio con I_d = 0, par controlado con I_q.

**Ampliación (no se enseña):** criterio de áreas con reenganche. Lo demás que antes estaba aquí (corriente de
conexión, zigzag y banco en V, autotransformador, grados IP, armónicos, característica reactiva y Potier,
oscilaciones pendulares) se explica ya como teoría porque cae en preguntas de test.

## Decidido
- **Motor universal**: incluido como teoría en `me5-07` (sale en una pregunta de test de mayo 2019).

# Física y Química — plan

> **Aviso (27-12-2026):** `src/data/lessons/` y `interactive-lesson-page.tsx` ya solo sirven a Dibujo Técnico. Las lecciones de las demás asignaturas se escriben en libreta (`docs/cuaderno-libreta.md`); lo que diga lo contrario más abajo es histórico.

Fuente: índice orientativo de `temp/fisica-y-quimica/LOMLOE.txt` (2.º, 3.º y 4.º de ESO, 1.º de Bachillerato y 2.º de Bachillerato de Física y de Química) más conocimiento general de la materia. El Real Decreto 243/2022 (`temp/BOE-A-2022-5521_copia.pdf`) solo cubre **Bachillerato**; el de ESO (RD 217/2022) y el desarrollo asturiano no están en el repositorio, así que para ESO el contenido sale del índice orientativo.

Materia en el menú: `fisica` con la etiqueta «Física y Química». Cursos ya creados (vacíos): `fisica-2-eso`, `fisica-3-eso`, `fisica-4-eso`, `fisica-1-bachillerato`, `fisica-2-bachillerato` (solo Física) y `quimica-2-bachillerato` (creado el 15-12-2026).

Convenciones (como en Dibujo Técnico): lecciones en `src/data/lessons/<curso>/<NN-tema>/<NN-leccion>.ts`, ids con sufijo `-fq2` (2.º ESO), herramientas y animaciones `fq2-…`, subtítulos `FQ2_SUBTITLES` en `shared.ts`, una herramienta interactiva por lección y animaciones Manim en las construcciones clave.

## 2.º de ESO (primer curso a desarrollar)

| Tema | Lecciones previstas |
|---|---|
| 1. La actividad científica | 5: método científico; magnitudes y Sistema Internacional; medida, error y cifras significativas; tablas y gráficas; laboratorio y seguridad |
| 2. La materia y sus propiedades | 5: masa, volumen y densidad; estados de agregación; modelo cinético-molecular; cambios de estado; gráficas de calentamiento |
| 3. Sustancias puras y mezclas | 5: clasificación de la materia; disoluciones y concentración; solubilidad; técnicas de separación; aplicaciones |
| 4. Estructura de la materia | 5: modelos atómicos; protones, neutrones y electrones; iones e isótopos; tabla periódica; átomos, moléculas e iones |
| 5. Cambios físicos y químicos | 4: cómo distinguirlos; reacciones químicas; conservación de la masa; combustión y oxidación |
| 6. El movimiento | 5: sistema de referencia y trayectoria; velocidad; MRU; gráficas posición-tiempo; problemas |
| 7. Las fuerzas | 5: concepto y vectores; peso y gravedad; fuerza elástica; rozamiento; equilibrio |
| 8. La energía | 5: formas de energía; cinética y potencial; conservación; calor y temperatura; fuentes y eficiencia |
| 9. La luz y el sonido | 5: propagación y sombras; reflexión; refracción; sonido; contaminación acústica |

Total previsto: 44 lecciones.

## 3.º de ESO (en desarrollo)

Ids con sufijo `-fq3`, herramientas y animaciones `fq3-…`, `FQ3_SUBTITLES`, `moduleId(320 + n)` (curso `fisica-3-eso`, `courseId(8)`). Retoma 2.º con más cálculo: notación científica, enlace y mol, ajuste y cálculos con masas, MRUA, leyes de Newton, trabajo y potencia, electricidad.

| Tema | Lecciones previstas |
|---|---|
| 1. El trabajo científico | 4: método y variables; notación científica y cifras significativas; factores de conversión; tablas, gráficas e informes |
| 2. El átomo y el sistema periódico | 5: modelos atómicos; Z, A y partículas; isótopos e iones; distribución electrónica; tabla periódica y propiedades |
| 3. Elementos y compuestos químicos | 6: elementos y símbolos; enlace iónico; enlace covalente; enlace metálico; fórmulas y masa molecular (mol); nomenclatura |
| 4. La reacción química | 5: ecuaciones y ajuste; conservación de la masa y cálculos; velocidad de reacción; combustión y oxidación; aplicaciones |
| 5. Disoluciones | 4: concentración; solubilidad; preparación y diluciones; separación |
| 6. El movimiento | 5: posición y velocidad media; MRU; aceleración; MRUA; gráficas y problemas |
| 7. Las fuerzas y sus efectos | 5: composición de fuerzas; leyes de Newton; peso, normal y rozamiento; presión; fluidos |
| 8. Energía y calor | 5: trabajo y potencia; conservación; calor y Q = m·c·ΔT; transmisión y aislamiento; rendimiento |
| 9. Electricidad | 6: carga; corriente, tensión y resistencia; ley de Ohm; serie y paralelo; potencia y energía; seguridad |
| 10. Química y sociedad | 5: productos cotidianos y pH; seguridad y etiquetado; combustibles y contaminación (con lluvia ácida); efecto invernadero; residuos y sostenibilidad |

Total previsto: 50 lecciones.

## 4.º de ESO (en desarrollo)

Ids con sufijo `-fq4`, herramientas y animaciones `fq4-…`, `FQ4_SUBTITLES`, `moduleId(340 + n)` (curso `fisica-4-eso`, `courseId(9)`). Retoma 3.º con más cálculo, más rigor y formulación inorgánica y orgánica.

| Tema | Lecciones previstas |
|---|---|
| 1. Actividad científica y magnitudes | 3: magnitudes escalares y vectoriales; error e incertidumbre; análisis de datos y ajuste lineal |
| 2. El átomo y la tabla periódica | 3: configuración electrónica; tabla periódica y configuración; propiedades periódicas |
| 3. Enlace químico | 4: iónico y redes cristalinas; covalente, Lewis y geometría; metálico y propiedades de las sustancias; fuerzas intermoleculares |
| 4. Formulación y nomenclatura | 6: números de oxidación; óxidos; hidruros e hidrácidos; sales binarias; hidróxidos y oxoácidos; oxisales |
| 5. Reacciones químicas | 6: mol y masa molar; estequiometría; reactivo limitante; tipos de reacciones y combustión; ácidos, bases y neutralización; oxidación-reducción y velocidad |
| 6. Química del carbono | 5: el carbono y sus enlaces; hidrocarburos; grupos funcionales; combustibles fósiles; polímeros y biomoléculas |
| 7. Cinemática | 5: posición, velocidad y aceleración vectoriales; MRU y MRUA; caída libre y tiro vertical; movimiento circular uniforme; gráficas y seguridad vial |
| 8. Dinámica | 5: leyes de Newton y diagramas de fuerzas; peso, normal y rozamiento; plano inclinado; tensión y poleas; fuerza elástica y fuerza centrípeta |
| 9. Fuerzas gravitatorias | 4: ley de gravitación universal; peso en cuerpos celestes; órbitas y satélites; fenómenos astronómicos |
| 10. Trabajo, energía y potencia | 5: trabajo y potencia; energías cinética y potencial; teorema trabajo-energía; conservación de la energía mecánica; rendimiento |
| 11. Calor y energía térmica | 4: temperatura y equilibrio; calor específico y cambios de estado; transmisión y dilatación; máquinas térmicas y ahorro |
| 12. Ondas | 5: movimiento ondulatorio; ondas mecánicas y electromagnéticas; sonido; luz (reflexión y refracción); aplicaciones y contaminación acústica |

Total previsto: 55 lecciones.

## 1.º de Bachillerato (Física y Química, 12 temas, 54 lecciones)

Ids `-fb1`, herramientas `fb1-`, subtítulos `FB1_SUBTITLES`, carpeta `src/data/lessons/fisica-1-bachillerato/`, moduleId 361–372 (base 360). Contenido según el índice de `LOMLOE.txt` y los saberes básicos de Bachillerato (RD 243/2022); con enfoque de resolución de problemas y nivel de Bachillerato (cálculo con vectores, magnitudes con incertidumbre y unidades SI).

| Tema | Lecciones previstas |
|---|---|
| 1. Estructura atómica | 4: modelos atómicos; espectros y modelo de Bohr; modelo mecanocuántico y números cuánticos; configuración electrónica |
| 2. Sistema periódico | 3: organización y configuración; propiedades periódicas; reactividad |
| 3. Enlace químico | 5: enlace iónico y redes; covalente y Lewis; geometría y polaridad; fuerzas intermoleculares; metálico y propiedades |
| 4. Formulación inorgánica | 4: números de oxidación y binarios; hidróxidos y oxoácidos; oxisales; nomenclaturas de composición y Stock |
| 5. Cantidad de sustancia | 4: mol y masa molar; composición centesimal; fórmula empírica y molecular; estequiometría de partida |
| 6. Gases y disoluciones | 5: variables y leyes de los gases; gas ideal; mezclas y presiones parciales; concentración de disoluciones; dilución y propiedades coligativas |
| 7. Reacciones químicas | 5: ajuste y estequiometría; reactivo limitante y rendimiento; ácidos y bases; oxidación-reducción; aplicaciones industriales y ambientales |
| 8. Química orgánica | 5: carbono y cadenas; hidrocarburos; grupos funcionales oxigenados; funciones nitrogenadas y ésteres; isomería y aplicaciones |
| 9. Cinemática | 5: sistemas de referencia y vectores; MRU y MRUA; caída libre y movimiento parabólico; movimiento circular; gráficas y problemas |
| 10. Estática y dinámica | 5: leyes de Newton; rozamiento y normal; planos inclinados; sistemas de cuerpos; elástica y equilibrio |
| 11. Trabajo, energía y potencia | 5: trabajo y potencia; energías y teorema; fuerzas conservativas; conservación; rendimiento y transformaciones |
| 12. Fuerzas gravitatorias | 4: ley y campo gravitatorio; energía potencial gravitatoria; movimiento orbital; aplicaciones |

## 2.º de Bachillerato · Física (10 temas, 52 lecciones) — plan propuesto el 14-12-2026

Curso `fisica-2-bachillerato` (`courseId(11)`, ya en el catálogo pero vacío). **Se escribe directamente en formato libreta**: no hay lecciones antiguas que migrar. Carpeta `src/components/lesson/notebook/fis2b/`, ids `fis2b-01`, `fis2b-02`…, slugs del currículo con sufijo `-f2b`, moduleId 375–384 (375–389 están libres).

**Fuentes.** No hay libro: el índice de `temp/fisica-y-quimica/LOMLOE.txt` (línea 555) y los saberes básicos de Física del RD 243/2022 (`temp/BOE-A-2022-5521_copia.pdf`), más conocimiento general y el nivel de la PAU. El Real Decreto pide cuatro cosas que el índice no trae y que este plan añade: **momento angular** y su conservación, **introducción a la astrofísica y la cosmología**, **flujo eléctrico** (teorema de Gauss) y el **modelo estándar de partículas**.

**Relación con 1.º Bach.** El tema 12 de 1.º (`fq1b-51` a `fq1b-54`) ya trata Kepler, el punto de campo nulo Tierra–Luna, la órbita circular y la velocidad de escape. En 2.º el campo gravitatorio va más allá (superposición vectorial, potencial, relación campo–potencial, momento angular, cambio de órbita) y los retos no repiten los de 1.º.

**Formato.** Lo de siempre en la libreta: hojas Explora → Demuestra/Compara → Ejemplo desarrollado → Construye y comprueba. El reto **solo se resuelve manipulando el dibujo** (escalas, asas, carriles, pulsar piezas), nunca tecleando un número. Notación con `notebook/format.ts`. Las lecciones cuyo contenido no admite manipulación quedan **solo de explicación**, sin pregunta (se marcan con «solo explicación»).

| Tema | Lecciones y reto «Construye y comprueba» |
|---|---|
| 1. Campo gravitatorio (6) | 01 Campo de varias masas: colocar una tercera masa para anular el campo en un punto (suma vectorial a la vista). 02 Potencial y energía potencial: mover el punto B por las equipotenciales hasta que el trabajo del campo valga lo pedido. 03 Relación campo–potencial: en la curva V(r), llevar el punto a donde la pendiente da el g pedido. 04 Momento angular y leyes de Kepler: arrastrar un satélite hasta la órbita geoestacionaria (T = 24 h, r ≈ 42 200 km). 05 Energía de satélites y cambio de órbita: ajustar el impulso para pasar de una órbita a otra del doble de radio, con la barra de energía. 06 Escape y astrofísica: comprimir una estrella hasta que la velocidad de escape sea c (radio de Schwarzschild del Sol, ≈ 3 km), con un cierre explicativo de cosmología. |
| 2. Campo eléctrico (5) | 07 Coulomb y superposición: colocar una carga de prueba en la recta de +4q y +q donde el campo es nulo. 08 Líneas de campo y flujo; Gauss: cambiar la superficie cerrada (tamaño y qué cargas encierra) hasta flujo nulo; se ve que el radio no cambia el flujo. 09 Potencial y superficies equipotenciales: mover el punto hasta V = 0 entre +q y −2q. 10 Trabajo y energía de cargas: la diferencia de potencial que acelera un electrón hasta la velocidad pedida. 11 Cargas en campos uniformes: la tensión entre placas para que el electrón salga rozando el borde (tubo de rayos catódicos). |
| 3. Campo magnético (5) | 12 Fuerza de Lorentz: ajustar B en un espectrómetro de masas para que cada isótopo llegue a su rendija. 13 Selector de velocidades y ciclotrón: el B que deja pasar recto un ion con E dado. 14 Fuerza sobre un conductor: la corriente que hace levitar una varilla en un campo (balanza de corriente). 15 Campo de hilo, espira y solenoide: la corriente de un segundo hilo para anular B en un punto. 16 Fuerza entre corrientes: la separación entre dos hilos para la fuerza por metro pedida (definición de amperio). |
| 4. Inducción electromagnética (5) | 17 Flujo magnético: girar una espira hasta el flujo pedido (Φ = B·S·cos θ). 18 Faraday y Lenz: mover el imán respecto a la bobina y elegir el sentido de la corriente inducida. 19 Varilla móvil: la velocidad de la varilla para la fem pedida (ε = B·L·v). 20 Generador de alterna: la frecuencia de giro y el número de espiras para 50 Hz y la tensión de pico pedida. 21 Transformador y transporte: las espiras del secundario para pasar de 230 a 12 V, y la tensión de la línea para que las pérdidas no pasen de un porcentaje dado. |
| 5. Movimiento ondulatorio (6) | 22 MAS: ajustar amplitud, frecuencia y fase inicial hasta encajar una gráfica x–t dada. 23 Energía del oscilador: la constante del muelle para un período dado, con barras de energía cinética y potencial. 24 Péndulo simple: la longitud para un período de 2 s. 25 Ecuación de una onda: ajustar λ, f y sentido hasta que y(x, t) coincida con la foto de la cuerda. 26 Interferencia y difracción: mover el punto entre dos focos hasta un mínimo (diferencia de caminos = λ/2). 27 Ondas estacionarias: la frecuencia del vibrador para el tercer armónico de una cuerda. |
| 6. El sonido (4) | 28 Intensidad y nivel sonoro: alejarse de la fuente hasta que el nivel baje a 60 dB. 29 Tono y timbre: sumar armónicos hasta el perfil de onda de un instrumento. 30 Efecto Doppler: la velocidad de la ambulancia para que se oiga la frecuencia dada. 31 Aplicaciones y contaminación acústica: solo explicación. |
| 7. Óptica (6) | 32 Naturaleza de la luz y espectro electromagnético: deslizar λ por el espectro hasta la frecuencia pedida. 33 Reflexión, refracción y reflexión total: el ángulo de entrada para que el rayo llegue a un punto del fondo, y el ángulo crítico de una fibra. 34 Dispersión, interferencia y polarización: la separación de rendijas (Young) para la separación de franjas pedida. 35 Espejos esféricos: colocar el objeto para una imagen real del doble de tamaño (trazado de rayos en vivo). 36 Lentes delgadas: la posición de la diapositiva para proyectar nítido en una pantalla. 37 El ojo y los instrumentos ópticos: la potencia de la lente que corrige una miopía (punto remoto dado). |
| 8. Relatividad (4) | 38 Límites de la física clásica y postulados: solo explicación (Michelson–Morley, simultaneidad). 39 Dilatación del tiempo: la velocidad de los muones para que lleguen al suelo. 40 Contracción de longitudes: la velocidad de una nave para que quepa en un hangar más corto. 41 Masa y energía: la masa que hay que convertir para la energía de una central en un año. |
| 9. Física cuántica (5) | 42 Radiación térmica: la temperatura de una estrella para que su máximo caiga en el color dado (ley de Wien). 43 Efecto fotoeléctrico: la frecuencia de la luz y el potencial de frenado que paran los electrones. 44 Dualidad onda-partícula: la tensión que acelera electrones hasta la λ de De Broglie de una red cristalina. 45 Principio de incertidumbre: solo explicación (energía–tiempo y posición–momento). 46 Modelo cuántico del átomo y aplicaciones: el salto de niveles que da la λ de un láser. |
| 10. Física nuclear y de partículas (6) | 47 Núcleo, defecto de masa y energía de enlace: colocar núcleos en la curva B/A y ver qué ganan fisión y fusión. 48 Radiactividad: llevar un núcleo por desintegraciones α y β en el mapa N–Z hasta el isótopo estable. 49 Ley de desintegración: la edad de una muestra por el carbono-14 restante. 50 Fisión y fusión: completar una reacción con carriles de A y Z, con la energía liberada. 51 Modelo estándar: montar protón y neutrón con quarks (uud y udd) hasta la carga correcta, y bosones de cada interacción. 52 Aplicaciones y protección radiológica: blindaje y distancia hasta la dosis máxima permitida. |

Total previsto: 52 lecciones, 49 con reto y 3 solo de explicación (31, 38 y 45).

**Lecciones sin versión antigua.** Como no hay fichero en `src/data/lessons/`, la página de lección abre la libreta aunque falte la lección antigua (`interactive-lesson-page.tsx`) y el test `lesson-folder-tree.test.ts` acepta las lecciones que solo existen en libreta.

**Orden de trabajo.** Tema a tema, en el orden de la tabla. Cada tema lleva: sus lecciones en `notebook/fis2b/`, sus entradas en `registry.ts` y el módulo en `curriculum.ts`, un test `notebook-fis2b-<tema>.test.tsx`, cálculo común en un fichero `.ts` cuando se repita (como `fq1b/gravedad.ts`), una fila en «Estado» y prueba en el navegador.

## 2.º de Bachillerato · Química (9 temas, 41 lecciones) — plan propuesto el 15-12-2026

Curso `quimica-2-bachillerato` (`courseId(24)`, orden 15, justo detrás de Física 2.º), temas con `moduleId(400)` a `moduleId(408)` y lecciones `lessonId(400NN)` a `lessonId(408NN)`. Lecciones en `notebook/qui2b/` (ids `qui2b-NN`, slugs con sufijo `-q2b`), nivel «Química; 2.º Bachillerato». Índice de `LOMLOE.txt` (línea 685). Los retos no repiten los de 1.º de Bachillerato (`fq1b`): allí ya están el ion ³⁵Cl⁻, la raya de 656 nm, el orbital 3d, el cromo, el bromo en la tabla, el CO₂ de Lewis, el ángulo del agua, la pila Zn–Ag y el pH 2 por dilución.

| Tema | Lecciones y retos |
|---|---|
| 1. Estructura atómica (4) | 1 Espectros y series: elegir el nivel final para que toda la serie caiga en un detector de 750–2000 nm (Paschen). 2 Números cuánticos y orbitales: ajustar n y l hasta igualar la forma y los nodos radiales de la ficha (4p). 3 Pauli, Hund y Aufbau: colocar los electrones 2p del oxígeno en sus cajas. 4 Iones y magnetismo: quitar electrones al Fe en el orden correcto hasta el Fe³⁺ ([Ar] 3d⁵). |
| 2. Sistema periódico (4) | 5 Carga efectiva y radio: recorrer el periodo 3 hasta el primer átomo con más del doble de Z_ef que el Na (P, reglas de Slater). 6 Energías de ionización: colocar el corte en el gran salto de las energías sucesivas de X (3.ª → 4.ª; aluminio). 7 Afinidad y electronegatividad: el no metal del periodo 2 que no desprende energía al captar un electrón (N, 2p³ semilleno). 8 Carácter metálico: marcar en la tabla el primer metal del grupo 14 (Sn). |
| 3. Enlace químico (6) | 9 Born-Haber: alargar la flecha de U hasta cerrar el ciclo del NaCl (−785 kJ/mol). 10 RPECV: pares enlazantes y libres del Cl en el ClF₃ (AX₃E₂, forma de T). 11 Polaridad: colocar dos Cl en el eteno para una molécula apolar (trans). 12 Hibridación: orbitales p que mezcla cada C del etino (sp). 13 Fuerzas intermoleculares: el alcohol lineal más largo miscible con agua (propan-1-ol). 14 Enlace metálico: desplazamiento mínimo que rompe un cristal iónico frente a un metal (una posición). |
| 4. Termodinámica química (5) | 15 Calorimetría: repartir 100 mL entre HCl y NaOH 1 M para la mayor subida de temperatura (50 y 50; ΔT ≈ 6,8 °C). 16 Hess: multiplicar tres combustiones para obtener la formación del metano ((1) + 2·(2) − (3); −74,8 kJ/mol). 17 Entalpías de enlace: enlaces H–H rotos y N–H formados en la síntesis del amoniaco (3 y 6; ΔH ≈ −93 kJ). 18 Entropía: reparto de seis partículas con más microestados (3 y 3; W = 20). 19 Gibbs: temperatura mínima del horno de cal (1150 K; T* ≈ 1110 K). |
| 5. Cinética química (4) | 20 Velocidad: velocidad de formación del NH₃ si el H₂ desaparece a 0,6 mol/(L·min) (0,4). 21 Orden: órdenes de NO y O₂ que predicen cuatro velocidades iniciales (2 y 1). 22 Arrhenius: energía de activación que duplica k entre 25 °C y 35 °C (55 kJ/mol). 23 Catalizadores y mecanismos: etapa lenta e intermedio del mecanismo de NO₂ + CO (etapa 1; NO₃). |
| 6. Equilibrio químico (5) | 24 Kc y Q: avanzar H₂ + I₂ ⇌ 2 HI hasta Q = Kc = 64 (x = 0,8). 25 Kp: moles de gas a cada lado en C(s) + CO₂ ⇌ 2 CO (1 y 2; Kp ≈ 1,9). 26 Grado de disociación: α del PCl₅ con la tabla del equilibrio (0,5). 27 Le Châtelier: temperatura, presión y catalizador para el mayor porcentaje de NH₃ (baja; alta; da igual). 28 Ks: menor concentración de NaCl que deja la plata disuelta por debajo de 10⁻⁶ mol/L (10⁻³). |
| 7. Ácidos y bases (5) | 29 Brønsted-Lowry: papel ácido o base de cada especie en NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, con los pares conjugados. 30 Ka: pKa de un ácido cuya disolución 0,1 M tiene pH 3 (pKa 5). 31 Hidrólisis: clasificar cinco sales en ácida, neutra o básica. 32 Reguladoras: mezcla de acético y acetato para pH 5,3 (80 y 20 mL). 33 Valoración: volumen de equivalencia del acético con NaOH y su indicador (25 mL; fenolftaleína). |
| 8. Reacciones redox (5) | 34 Número de oxidación: el del cromo en el Cr₂O₇²⁻, con barras que suman la carga del ion (+6). 35 Ion-electrón: electrones de la semirreacción del permanganato y veces que se toma la del hierro (5 y 5). 36 Pilas: elegir ánodo y cátodo entre cinco metales para una pila de 1,10 V (Zn y Cu). 37 Electrólisis: corriente para depositar 2,16 g de plata en 965 s, con una cuba de cobre en serie (2 A). 38 Corrosión: el metal que protege un casco de acero como ánodo de sacrificio (Zn). |
| 9. Química orgánica (3) | 39 Isomería espacial: marcar los carbonos quirales del 2-cloro-3-metilpentano (C2 y C3). 40 Reacciones orgánicas: clasificar cinco reacciones en sustitución, adición, eliminación o condensación. 41 Polímeros: monómero y número de unidades de una cadena de PVC de 62 500 g/mol (cloruro de vinilo; 1000). |

**Orden de trabajo.** Igual que en Física 2.º: tema a tema, con test `notebook-qui2b-<tema>.test.tsx`, entrada en `registry.ts`, `notebook/vistas/<carpeta>.tsx`, `curriculum.ts` y `blocks.ts`, `npm run seed:generate`, una fila en «Estado» y prueba en el navegador. Diagramas de cajas de orbitales reutilizables en `qui2b/cajas.tsx`.

## Estado

| Tema | Estado |
|---|---|
| Plan de 2.º ESO | Aprobado por el usuario |
| 2.º ESO · 1. La actividad científica | Hecho (5 lecciones, `src/data/lessons/fisica-2-eso/01-actividad-cientifica/`; herramientas `Fq2MedidaTools.tsx`, animación `fq2-metodo.tsx`; bloque `fisica-metodo-medida`; moduleId 301) |
| 2.º ESO · 2. La materia y sus propiedades | Hecho (5 lecciones, `02-materia-propiedades/`; herramientas `Fq2MateriaTools.tsx`, animación `fq2-materia.tsx`; bloque `fisica-materia`; moduleId 302) |
| 2.º ESO · 3. Sustancias puras y mezclas | Hecho (5 lecciones, `03-sustancias-puras-mezclas/`; herramientas `Fq2MezclasTools.tsx`, animación `fq2-destilacion.tsx`; bloque `fisica-materia`; moduleId 303) |
| 2.º ESO · 4. Estructura de la materia | Hecho (5 lecciones, `04-estructura-materia/`; herramientas `Fq2AtomoTools.tsx`, animación `fq2-rutherford.tsx`; bloque `fisica-materia`; moduleId 304) |
| 2.º ESO · 5. Cambios físicos y químicos | Hecho (4 lecciones, `05-cambios-fisicos-quimicos/`; herramientas `Fq2ReaccionesTools.tsx`, animación `fq2-lavoisier.tsx`; bloque `fisica-cambios-quimicos`; moduleId 305) |
| 2.º ESO · 6. El movimiento | Hecho (5 lecciones, `06-el-movimiento/`; herramientas `Fq2MovimientoTools.tsx`, animación `fq2-mru.tsx`; bloque `fisica-movimiento-fuerzas`; moduleId 306) |
| 2.º ESO · 7. Las fuerzas | Hecho (5 lecciones, `07-las-fuerzas/`; herramientas `Fq2FuerzasTools.tsx`, animación `fq2-fuerzas.tsx`; bloque `fisica-movimiento-fuerzas`; moduleId 307) |
| 2.º ESO · 8. La energía | Hecho (5 lecciones, `08-la-energia/`; herramientas `Fq2EnergiaTools.tsx`, animación `fq2-energia.tsx`; bloque `fisica-energia-ondas`; moduleId 308) |
| 2.º ESO · 9. La luz y el sonido | Hecho (5 lecciones, `09-la-luz-y-el-sonido/`; herramientas `Fq2LuzSonidoTools.tsx`, animación `fq2-luz.tsx`; bloque `fisica-energia-ondas`; moduleId 309). **Física y Química 2.º ESO completo: 44 lecciones en 9 temas.** |
| 3.º ESO · 1. El trabajo científico | Hecho (4 lecciones, `src/data/lessons/fisica-3-eso/01-el-trabajo-cientifico/`; herramientas `Fq3TrabajoTools.tsx`; bloque `fisica-metodo-medida`; moduleId 321; ids `-fq3`, herramientas `fq3-`) |
| 3.º ESO · 2. El átomo y el sistema periódico | Hecho (5 lecciones, `02-el-atomo-y-el-sistema-periodico/`; herramientas `Fq3AtomoTools.tsx` (y reutiliza `fq2-construir-atomo-explorador` y `fq2-tabla-periodica-explorador`), animación `fq3-atomo.tsx`; bloque `fisica-materia`; moduleId 322) |
| 3.º ESO · 3. Elementos y compuestos químicos | Hecho (6 lecciones, `03-elementos-y-compuestos-quimicos/`; herramientas `Fq3CompuestosTools.tsx`, animación `fq3-enlace.tsx`; bloque `fisica-materia`; moduleId 323) |
| 3.º ESO · 4. La reacción química | Hecho (5 lecciones, `04-la-reaccion-quimica/`; herramientas `Fq3ReaccionesTools.tsx` (y reutiliza `fq2-ajuste-ecuacion-explorador`), animación `fq3-colisiones.tsx`; bloque `fisica-cambios-quimicos`; moduleId 324) |
| 3.º ESO · 5. Disoluciones | Hecho (4 lecciones, `05-disoluciones/`; herramientas `Fq3DisolucionesTools.tsx`; bloque `fisica-materia`; moduleId 325) |
| 3.º ESO · 6. El movimiento | Hecho (5 lecciones, `06-el-movimiento/`; herramientas `Fq3MovimientoTools.tsx` (y reutiliza `fq2-mru-explorador`), animación `fq3-mrua.tsx`; bloque `fisica-movimiento-fuerzas`; moduleId 326) |
| 3.º ESO · 7. Las fuerzas y sus efectos | Hecho (5 lecciones, `07-las-fuerzas-y-sus-efectos/`; herramientas `Fq3FuerzasTools.tsx`; bloque `fisica-movimiento-fuerzas`; moduleId 327) |
| 3.º ESO · 8. Energía y calor | Hecho (5 lecciones, `08-energia-y-calor/`; herramientas `Fq3EnergiaTools.tsx`; bloque `fisica-energia-ondas`; moduleId 328) |
| 3.º ESO · 9. Electricidad | Hecho (6 lecciones, `09-electricidad/`; herramientas `Fq3ElectricidadTools.tsx`, animación `fq3-corriente.tsx`; bloque nuevo `fisica-electricidad`; moduleId 329) |
| 3.º ESO · 10. Química y sociedad | Hecho (5 lecciones, `10-quimica-y-sociedad/`; herramientas `Fq3SociedadTools.tsx`; bloque `fisica-cambios-quimicos`; moduleId 330). **Física y Química 3.º ESO completo: 50 lecciones en 10 temas.** |
| 4.º ESO · 1. Actividad científica y magnitudes | Hecho (3 lecciones, `src/data/lessons/fisica-4-eso/01-actividad-cientifica-magnitudes/`; herramientas `Fq4MagnitudesTools.tsx`; bloque `fisica-metodo-medida`; moduleId 341; ids `-fq4`, herramientas `fq4-`) |
| 4.º ESO · 2. El átomo y la tabla periódica | Hecho (3 lecciones, `02-el-atomo-y-la-tabla-periodica/`; herramientas `Fq4AtomoTools.tsx`; bloque `fisica-materia`; moduleId 342) |
| 4.º ESO · 3. Enlace químico | Hecho (4 lecciones, `03-enlace-quimico/`; herramientas `Fq4EnlaceTools.tsx`; bloque `fisica-materia`; moduleId 343) |
| 4.º ESO · 4. Formulación y nomenclatura | Hecho (6 lecciones, `04-formulacion-y-nomenclatura/`; motor de formulación y herramientas `Fq4FormulacionTools.tsx`; bloque `fisica-materia`; moduleId 344) |
| 4.º ESO · 5. Reacciones químicas | Hecho (6 lecciones, `05-reacciones-quimicas/`; herramientas `Fq4ReaccionesTools.tsx`; bloque `fisica-cambios-quimicos`; moduleId 345) |
| 4.º ESO · 6. Química del carbono | Hecho (5 lecciones, `06-quimica-del-carbono/`; herramientas `Fq4CarbonoTools.tsx`; animación `fq4-polimerizacion`; bloque `fisica-cambios-quimicos`; moduleId 346) |
| 4.º ESO · 7. Cinemática | Hecho (5 lecciones, `07-cinematica/`; herramientas `Fq4CinematicaTools.tsx`; animación `fq4-mcu`; bloque `fisica-movimiento-fuerzas`; moduleId 347) |
| 4.º ESO · 8. Dinámica | Hecho (5 lecciones, `08-dinamica/`; herramientas `Fq4DinamicaTools.tsx`; animación `fq4-diagrama-fuerzas`; bloque `fisica-movimiento-fuerzas`; moduleId 348) |
| 4.º ESO · 9. Fuerzas gravitatorias | Hecho (4 lecciones, `09-fuerzas-gravitatorias/`; herramientas `Fq4GravitacionTools.tsx`; animación `fq4-canon-newton`; bloque `fisica-movimiento-fuerzas`; moduleId 349) |
| 4.º ESO · 10. Trabajo, energía y potencia | Hecho (5 lecciones, `10-trabajo-energia-potencia/`; herramientas `Fq4EnergiaTools.tsx`; animación `fq4-conservacion-pista`; bloque `fisica-energia-ondas`; moduleId 350) |
| 4.º ESO · 11. Calor y energía térmica | Hecho (4 lecciones, `11-calor-energia-termica/`; herramientas `Fq4CalorTools.tsx`; animación `fq4-curva-calentamiento`; bloque `fisica-energia-ondas`; moduleId 351) |
| 4.º ESO · 12. Ondas | Hecho (5 lecciones, `12-ondas/`; herramientas `Fq4OndasTools.tsx`; animación `fq4-ondas`; bloque `fisica-energia-ondas`; moduleId 352) |
| 1.º Bach. · 1. Estructura atómica | Hecho (4 lecciones, `src/data/lessons/fisica-1-bachillerato/01-estructura-atomica/`; herramientas `Fb1AtomoTools.tsx`; animación `fb1-orbitales`; bloque `fisica-materia`; moduleId 361; ids `-fb1`, herramientas `fb1-`) |
| 1.º Bach. · 2. Sistema periódico | Hecho (3 lecciones, `02-sistema-periodico/`; herramientas `Fb1PeriodicaTools.tsx`; animación `fb1-radio-atomico`; bloque `fisica-materia`; moduleId 362) |
| 1.º Bach. · 3. Enlace químico | Hecho (5 lecciones, `03-enlace-quimico/`; herramientas `Fb1EnlaceTools.tsx`; animación `fb1-mar-electrones`; bloque `fisica-materia`; moduleId 363) |
| 1.º Bach. · 4. Formulación inorgánica | Hecho (4 lecciones, `04-formulacion-inorganica/`; motor y herramientas `Fb1FormulacionTools.tsx` (binarios, oxoácidos, oxisales y entrenador, con nomenclatura sistemática, Stock y tradicional); animación `fb1-regla-aspa`; bloque `fisica-materia`; moduleId 364) |
| 1.º Bach. · 5. Cantidad de sustancia | Hecho (4 lecciones, `05-cantidad-de-sustancia/`; herramientas `Fb1CantidadTools.tsx`; animación `fb1-mol`; bloque `fisica-cambios-quimicos`; moduleId 365) |
| 1.º Bach. · 6. Gases y disoluciones | Hecho (5 lecciones, `06-gases-y-disoluciones/`; herramientas `Fb1GasesTools.tsx`; animación `fb1-gas-particulas`; bloque `fisica-cambios-quimicos`; moduleId 366) |
| 1.º Bach. · 7. Reacciones químicas | Hecho (5 lecciones, `07-reacciones-quimicas/`; herramientas `Fb1ReaccionesTools.tsx` (ajuste, limitante, pH, valoración, pilas e industria); animación `fb1-pila-daniell`; bloque `fisica-cambios-quimicos`; moduleId 367) |
| 1.º Bach. · 8. Química orgánica | Hecho (5 lecciones, `08-quimica-organica/`; herramientas `Fb1OrganicaTools.tsx` (nomenclatura de hidrocarburos ramificados, 10 funciones, isomería y reacciones); animación `fb1-cadenas-carbono`; bloque `fisica-cambios-quimicos`; moduleId 368) |
| 1.º Bach. · 9. Cinemática | Hecho (5 lecciones, `09-cinematica/`; herramientas `Fb1CinematicaTools.tsx` (vectores r, v, a con componentes intrínsecas, gráficas MRU/MRUA, tiro oblicuo, MCU/MCUA, barca en un río); animación `fb1-parabolico`; bloque `fisica-movimiento-fuerzas`; moduleId 369) |
| 1.º Bach. · 10. Estática y dinámica | Hecho (5 lecciones, `10-estatica-y-dinamica/`; herramientas `Fb1DinamicaTools.tsx` (composición de fuerzas, plano inclinado con rozamiento, Atwood y mesa con polea, muelles y Hooke, choques); animación `fb1-plano`; bloque `fisica-movimiento-fuerzas`; moduleId 370) |
| 1.º Bach. · 11. Trabajo, energía y potencia | Hecho (5 lecciones, `11-trabajo-energia-potencia/`; herramientas `Fb1EnergiaTools.tsx` (trabajo de fuerzas, teorema de las fuerzas vivas, rampa con rozamiento, muelle y energía, potencia y rendimiento); animación `fb1-conservacion`; bloque `fisica-energia-ondas`; moduleId 371) |
| 1.º Bach. · 12. Fuerzas gravitatorias | Hecho (4 lecciones, `12-fuerzas-gravitatorias/`; herramientas `Fb1GravitacionTools.tsx` (órbitas de Kepler, campo gravitatorio por astro, satélites y escape, energía orbital y cambio de órbita); animación `fb1-kepler`; bloque `fisica-movimiento-fuerzas`; moduleId 372) |
| 2.º Bach. Física · 1. Campo gravitatorio | Hecho (14-12-2026; 6 lecciones `fis2b-01` a `fis2b-06`, carpeta `src/components/lesson/notebook/fis2b/`, cálculo común `fis2b/gravedad.ts`, test `notebook-fis2b-gravitatorio.test.tsx`; moduleId 375, lessonId 37501–37506). Probado en el navegador. |
| 2.º Bach. Física · 2. Campo eléctrico | Hecho (14-12-2026; 5 lecciones `fis2b-07` a `fis2b-11`, constantes y dibujo de cargas en `fis2b/electrico.tsx`, test `notebook-fis2b-electrico.test.tsx`; moduleId 376, lessonId 37601–37605). Probado en el navegador. |
| 2.º Bach. Física · 3. Campo magnético | Hecho (14-12-2026; 5 lecciones `fis2b-12` a `fis2b-16`, rejilla de campo y hilos en `fis2b/magnetico.tsx`, test `notebook-fis2b-magnetico.test.tsx`; moduleId 377, lessonId 37701–37705). Probado en el navegador. |
| 2.º Bach. Física · 4. Inducción electromagnética | Hecho (14-12-2026; 5 lecciones `fis2b-17` a `fis2b-21`, test `notebook-fis2b-induccion.test.tsx`; moduleId 378, lessonId 37801–37805). Probado en el navegador. |
| 2.º Bach. Física · 5. Movimiento ondulatorio | Hecho (14-12-2026; 6 lecciones `fis2b-22` a `fis2b-27`, test `notebook-fis2b-ondas.test.tsx`; moduleId 379, lessonId 37901–37906). Probado en el navegador. |
| 2.º Bach. Física · 6. El sonido | Hecho (14-12-2026; 4 lecciones `fis2b-28` a `fis2b-31`, la 31 solo de explicación; test `notebook-fis2b-sonido.test.tsx`; moduleId 380, lessonId 38001–38004). Probado en el navegador. |
| 2.º Bach. Física · 7. Óptica | Hecho (14-12-2026; 6 lecciones `fis2b-32` a `fis2b-37`, piezas de trazado de rayos en `fis2b/optica.tsx`, test `notebook-fis2b-optica.test.tsx`; moduleId 381, lessonId 38101–38106). Probado en el navegador. |
| 2.º Bach. Física · 8. Relatividad | Hecho (14-12-2026; 4 lecciones `fis2b-38` a `fis2b-41`, la 38 solo de explicación; factor γ en `fis2b/relatividad.ts`, test `notebook-fis2b-relatividad.test.tsx`; moduleId 382, lessonId 38201–38204). Probado en el navegador. |
| 2.º Bach. Física · 9. Física cuántica | Hecho (14-12-2026; 5 lecciones `fis2b-42` a `fis2b-46`, la 45 solo de explicación; test `notebook-fis2b-cuantica.test.tsx`; moduleId 383, lessonId 38301–38305). Probado en el navegador. |
| 2.º Bach. Física · 10. Física nuclear y de partículas | Hecho (15-12-2026; 6 lecciones `fis2b-47` a `fis2b-52`; símbolos en `fis2b/nuclear.ts`, test `notebook-fis2b-nuclear.test.tsx`; moduleId 384, lessonId 38401–38406). Probado en el navegador. Con este tema, Física 2.º Bachillerato queda completa: 52 lecciones. |
| 2.º Bach. Química · 1. Estructura atómica | Hecho (15-12-2026; 4 lecciones `qui2b-01` a `qui2b-04`, cajas de orbitales en `qui2b/cajas.tsx`, test `notebook-qui2b-atomo.test.tsx`; moduleId 400, lessonId 40001–40004; bloque «La materia»). Probado en el navegador. |
| 2.º Bach. Química · 2. Sistema periódico | Hecho (15-12-2026; 4 lecciones `qui2b-05` a `qui2b-08`, test `notebook-qui2b-periodico.test.tsx`; moduleId 401, lessonId 40101–40104; bloque «La materia»). Probado en el navegador. |
| 2.º Bach. Química · 3. Enlace químico | Hecho (15-12-2026; 6 lecciones `qui2b-09` a `qui2b-14`, test `notebook-qui2b-enlace.test.tsx`; moduleId 402, lessonId 40201–40206; bloque «La materia»). Probado en el navegador. |
| 2.º Bach. Química · 4. Termodinámica química | Hecho (15-12-2026; 5 lecciones `qui2b-15` a `qui2b-19`, test `notebook-qui2b-termodinamica.test.tsx`; moduleId 403, lessonId 40301–40305; bloque «Los cambios químicos»). Probado en el navegador. |
| 2.º Bach. Química · 5. Cinética química | Hecho (15-12-2026; 4 lecciones `qui2b-20` a `qui2b-23`, test `notebook-qui2b-cinetica.test.tsx`; moduleId 404, lessonId 40401–40404; bloque «Los cambios químicos»). Probado en el navegador. |
| 2.º Bach. Química · 6. Equilibrio químico | Hecho (15-12-2026; 5 lecciones `qui2b-24` a `qui2b-28`, test `notebook-qui2b-equilibrio.test.tsx`; moduleId 405, lessonId 40501–40505; bloque «Los cambios químicos»). Probado en el navegador. |
| 2.º Bach. Química · 7. Ácidos y bases | Hecho (15-12-2026; 5 lecciones `qui2b-29` a `qui2b-33`, test `notebook-qui2b-acidos.test.tsx`; moduleId 406, lessonId 40601–40605; bloque «Los cambios químicos»). Probado en el navegador. |
| 2.º Bach. Química · 8. Reacciones redox | Hecho (16-12-2026; 5 lecciones `qui2b-34` a `qui2b-38`, test `notebook-qui2b-redox.test.tsx`; moduleId 407, lessonId 40701–40705; bloque «Los cambios químicos»). Probado en el navegador. |
| 2.º Bach. Química · 9. Química orgánica | Hecho (16-12-2026; 3 lecciones `qui2b-39` a `qui2b-41`, test `notebook-qui2b-organica.test.tsx`; moduleId 408, lessonId 40801–40803; bloque «Los cambios químicos»). Probado en el navegador. Con este tema, Química 2.º Bachillerato queda completa: 9 temas y 41 lecciones. |

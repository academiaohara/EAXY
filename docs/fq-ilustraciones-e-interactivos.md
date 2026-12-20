# Ilustraciones y prácticas de Física y Química

Plan para ejecutar por temas sobre la copia local de EAXY. Inventario del 16-12-2026. Abarca 296 archivos de lección en 62 temas. Las propuestas son hipótesis de diseño. El inventario se tomó de los archivos locales, la revisión visual individual corresponde al ejecutor de cada lote.

## Encargo para el siguiente modelo

> Trabaja en la carpeta local del usuario con todos sus cambios pendientes. GitHub queda para el final. Lee las instrucciones locales y la guía de Next correspondiente. Abre únicamente el lote solicitado de este documento y sus archivos. Antes de editar, comprueba el dibujo real, los pasos, el objetivo, el tutor y la corrección. Revisa críticamente la propuesta y adáptala. Ejecuta las mejoras de ilustración e interacción, crea los recursos necesarios, prueba el resultado y anota al final del documento qué queda pendiente. Conserva el trabajo local existente. Detente al acabar el lote.

**Orden sugerido.** Seguir el orden de las lecciones desde L01 de 2.º ESO. Revisar teoría, ilustraciones, animación y reto por separado. Aprovechar los pilotos parciales de L06, L07–10 y L23 sin saltarse las explicaciones. Continuar por 3.º, 4.º y Bachillerato.

**Alcance.** Revisar todas las hojas, incluidos ejemplos y prácticas de la libreta. Los cuadernos independientes de ejercicios resueltos tienen otro formato. Si aparece allí una ilustración reutilizable, aprovecharla respetando sus pasos y datos.

## Cómo decidir qué construir

1. Por hoja, identificar qué debería poder explicar el alumno con la imagen. Si el dibujo ya funciona, conservarlo. Señalar fallos concretos como texto tapado, escala cambiante, dibujo que anticipa el resultado o variable sin efecto visible. Contrastar cada propuesta con los datos del ejercicio antes de cambiarlo.
2. En la teoría, plantear primero el fenómeno, después revelar la relación y por último la cuenta. Mantener el encuadre y los colores al pasar a la práctica. Si el reto es una gráfica, permitir tomar el trazo. Si es un instrumento, tomar la pieza que se mueve. Evitar carriles, deslizadores, campos numéricos y preguntas de opción múltiple. Cuando una explicación baste, evitar añadir un reto artificial.
3. En el reto, hacer que una acción cambie una magnitud y el dibujo responda a ella. Al comprobar, explicar la condición que falta según lo construido. Conservar el objetivo curricular, el progreso local, el reinicio y las pistas. Un buen manipulable puede servir en varias lecciones con datos distintos.
4. Usar `src/components/lesson/notebook/<curso>/` y piezas controladas en `interactivos/` dentro de un grupo SVG de 480 × 320. Reutilizar `Moleculas.tsx`, `Reaccion.tsx` y `LaboratorioDensidad.tsx` cuando encajen. Respetar `format.ts`, escala fija, teclado, foco visible y movimiento reducido. Detalles en [cuaderno-libreta](cuaderno-libreta.md).

## Producción de imágenes

**Criterio editorial.** Diseñar cada figura como una ilustración de libro de texto. Dar protagonismo al fenómeno, separar los rótulos del dibujo, alinear las comparaciones y reservar los colores intensos para la información que se debe seguir. Revisar a tamaño de lectura cada paso, incluidos los estados intermedios. Mantener la misma convención visual en el reto y la teoría. Acompañar el color con signos o formas. Aclarar cuándo se trata de un esquema sin escala o una representación de probabilidad.

Antes de generar, buscar en `temaN-sketches.tsx`, `docs/animaciones-png/libreta-*.md` y `public/lesson/notebook/`. Contrastar el PNG existente con la escena. Un encargo escrito puede seguir pendiente aunque se vea su reserva vectorial.

- **PNG** en el catálogo indica una propuesta de objeto de ilustración digital con contornos regulares y colores planos. Generarlo si hace el fenómeno más reconocible y no hay equivalente válido. Un archivo por objeto que se desplaza o se reutiliza por separado. Fijar primero el tamaño, el punto de contacto, la perspectiva y el hueco disponible. Evitar incrustar piezas móviles en la imagen.
- **SVG** para geometría, curvas, átomos, campos, partes que se deforman, escalas, niveles y cifras. Puede combinarse con el PNG de la carcasa o el objeto. Dibujar un esquema claro cuando interese ver el interior.
- Para cada PNG, registrar en `docs/animaciones-png/libreta-<tema>.md` el destino, tamaño de entrega, uso y encargo. Seguir la [guía de Física y Química](animaciones-png/README.md#física-y-química). Entregar en `public/lesson/notebook/<tema>/<nombre>.png`, integrar con `Sketch` centrado en x e y, ancho y alto definidos y reserva vectorial obligatoria. Verificar los huecos interiores y el aspecto a tamaño real. Si falta el recurso, marcarlo pendiente.
- **Plantilla para el generador.** «Ilustración científica digital de [objeto], [vista y orientación], con [zona de apoyo o conexión] despejada. Contornos uniformes, formas geométricas claras y rellenos planos en [colores de la escena]. Fondo transparente, incluidos los huecos. Sin rayado manual, texturas, papel, texto, cifras ni flechas. Excluye [partes que dibujará el SVG]».
- **Ejemplo para L27 de 2.º.** Bicicleta azul de perfil hacia la derecha, ruedas alineadas sobre el mismo suelo, cuadros y radios sencillos con huecos transparentes. El SVG aporta las marcas temporales, el recorrido y la gráfica. Reusar en L26–29 cuando el enunciado lo permita.

## Primer lote · 2.º ESO, Materia

En este lote la graduación, el movimiento y las partículas son funcionales. Priorizar el dibujo vectorial. Una imagen adicional se justifica si explica una escena de teoría que falta. Mantener la densidad de L06 como referencia del nivel de acabado.

| Lección | Ilustración y secuencia | Práctica y criterio de aceptación |
|---|---|---|
| L07 Estados | Dos jeringuillas selladas a la misma escala. Cuerpo transparente, marcas legibles, aire y agua distinguibles. Conservar el número de partículas al comprimir el gas. | Tomar el émbolo completo. El aire llega a 20 mL desde 60 mL y el agua permanece en 60 mL en este modelo. Al insistir en el agua, explicar su escasa compresibilidad. |
| L08 Modelo cinético | Termómetro de doble escala junto al gas. Alinear las equivalencias de ambas escalas. Cambiar la agitación sin crear partículas ni variar su tamaño. | Mover el extremo de la columna. Llegar a 300 K con la conversión y precisión usadas por la lección. Comprobar extremos, teclado y movimiento reducido. |
| L09 Cambios de estado | Mostrar la misma sustancia en red, agrupación desordenada y gas disperso. Separar las trayectorias y rotular fuera de los trazos. | Tomar la punta de cada flecha. Encajar la naranja desde sólido a gas y la verde desde gas a líquido. Mostrar qué transición se construyó si el destino es incorrecto. |
| L10 Calentamiento | Coordinar curva, termómetro y muestra. En la primera meseta coexisten sólido y líquido, en la segunda líquido y gas. El calor sigue entrando aunque la temperatura se mantenga. | Tomar cada tramo horizontal y conservar la continuidad de las rampas. Validar 60 y 140 °C, el orden y las pistas cuando solo una meseta sea correcta. |

## Catálogo de encargos

Cada fila es un tema. Los números corresponden a archivos Lnn dentro de la carpeta de curso. La columna «Revisar» enumera usos directos de `Scale` o `Rail` detectados en el inventario inicial. Es una pista de búsqueda, no un diagnóstico de calidad. Revisar también los puntos que actúen como un deslizador encubierto. Para cada lección del tramo, aplicar la idea al fenómeno que enseña, conservando el nivel y los ejemplos locales.

### 2.º ESO · [fq2](../src/components/lesson/notebook/fq2/) · 44 lecciones

| Tema | Lecciones | Revisar | Ilustraciones propuestas | Gesto y efecto que debe verse |
|---|---|---|---|---|
| 1. Ciencia | 01–05 | — | PNG lápiz y cronómetro. SVG regla, medidas y puntos. | Alinear el cero con el objeto, repetir medidas y colocar los datos en su gráfica. Mostrar cómo afecta un cero mal colocado. |
| 2. Materia | 06–10 | — | SVG de balanza, probeta, jeringuillas y partículas. | Ver primer lote. En L06 comprobar que dos masas iguales desplazan volúmenes distintos. |
| 3. Mezclas | 11–15 | — | PNG colador y cucharilla. SVG líquido, filtro y sedimento. | Verter porciones, observar el exceso que queda sin disolver y montar el recorrido de separación. Conservar el soluto al añadir agua. |
| 4. Estructura | 16–20 | 17, 18, 20 | SVG núcleo y capas. PNG globo para contextualizar el helio. | Montar un átomo y cambiar una partícula cada vez. Resaltar qué cambia de elemento, masa o carga. Conectar con la casilla de la tabla. |
| 5. Cambios químicos | 21–24 | 22, 24 | SVG recipiente cerrado y moléculas. PNG clavo en dos estados para oxidación. | Reagrupar los mismos átomos. En L23 conservar el banco del amoniaco y enlazarlo con la explicación paso a paso del metano. |
| 6. Movimiento | 25–29 | 26, 27 | PNG bicicleta de perfil y poste. SVG huellas a intervalos iguales. | Situar el observador, marcar posiciones al paso del ciclista y reconstruir la gráfica. Superponer dos recorridos para hallar el encuentro. |
| 7. Fuerzas | 30–34 | 31, 33 | PNG caja y suelo rugoso. SVG muelle, cuerda y vectores. | Colgar pesas, tirar de la cuerda y orientar fuerzas. La caja se mueve según la resultante, con reacción visible al soltar. |
| 8. Energía | 35–39 | 35, 36, 37, 38, 39 | PNG carrito y lámpara. SVG pista y transformaciones. | Elevar y soltar el carrito. Seguir la transformación y localizar las pérdidas. Al mezclar, observar hacia dónde se transfiere calor. |
| 9. Luz y sonido | 40–44 | 42, 44 | PNG linterna y altavoz de perfil. SVG pantalla, rayos y frentes. | Mover el foco, girar el espejo, cambiar el medio y alejar el receptor. Comprobar sombra, dirección o tiempo de llegada. |

### 3.º ESO · [fq3](../src/components/lesson/notebook/fq3/) · 50 lecciones

| Tema | Lecciones | Revisar | Ilustraciones propuestas | Gesto y efecto que debe verse |
|---|---|---|---|---|
| 1. Trabajo científico | 01–04 | 01 | PNG soporte. SVG péndulo, cronómetro y papel milimetrado. | Variar la longitud por el punto de suspensión y cronometrar varias oscilaciones. Llevar los pares de datos a la gráfica. |
| 2. Átomo | 05–09 | 06, 08 | PNG fósil o globo según contexto. SVG núcleo y tabla vinculados. | Intercambiar neutrones y electrones por separado. Mantener la casilla al crear isótopos e iones. |
| 3. Compuestos | 10–15 | 10, 11, 13, 14, 15 | SVG red iónica, bolas y varillas, electrones compartidos. | Construir la proporción neutra de una red o completar enlaces en el constructor. Deducir fórmula y masa del montaje. |
| 4. Reacción | 16–20 | 17, 18, 20 | SVG banco molecular y diagrama de energía. PNG recipiente si aporta contexto. | Ajustar cantidades con moléculas, comparar recuentos y conservar masa. Relacionar choques y velocidad sin confundirla con energía liberada. |
| 5. Disoluciones | 21–24 | 21, 23 | PNG embudo y soporte. SVG menisco, cristales y pipeta. | Trasvasar una alícuota y enrasar. Conservar el soluto de la alícuota y hacer visible el cambio de concentración. |
| 6. Movimiento | 25–29 | 25, 29 | PNG coche de perfil. SVG marcas de posición y gráficas sincronizadas. | Reconstruir el movimiento con huellas. Desplazar el inicio de la frenada y distinguir reacción y frenado en la distancia total. |
| 7. Fuerzas | 30–34 | — | PNG caja y ventosa. SVG dinamómetro y agua desplazada. | Girar la caja para cambiar el apoyo. Sumergir un cuerpo suspendido y comparar empuje con pérdida de peso aparente. |
| 8. Energía | 35–39 | 35, 37, 38, 39 | PNG trineo, taza y funda. SVG altura, calor y curvas. | Soltar a distintas alturas, envolver la taza y comparar enfriamientos con la misma temperatura inicial. |
| 9. Electricidad | 40–45 | 42, 43, 44 | PNG pila y bombilla. SVG bornes, cables y medidores. | Tender cables entre bornes, abrir una rama y comprobar qué bombillas siguen encendidas. Colocar los medidores en su posición física. |
| 10. Sociedad | 46–50 | 46, 47, 48, 49 | PNG envases cotidianos. SVG escala de color y recorridos de residuos. | Aplicar una tira indicadora virtual y contrastarla con el patrón. Separar componentes de un envase y seguir sus destinos. |

### 4.º ESO · [fq4](../src/components/lesson/notebook/fq4/) · 55 lecciones

| Tema | Lecciones | Revisar | Ilustraciones propuestas | Gesto y efecto que debe verse |
|---|---|---|---|---|
| 1. Magnitudes | 01–03 | 02 | SVG vectores, bandas de incertidumbre y nube de puntos. | Mover extremos de vectores y ajustar una recta con dos puntos. Mostrar los residuos de cada medida. |
| 2. Átomo | 04–06 | — | SVG casillas de orbitales y mapa periódico. | Distribuir electrones y localizar el elemento por su configuración. Comparar tendencias entre vecinos. |
| 3. Enlace | 07–10 | 10 | SVG Lewis, geometría, red y dipolos. | Formar enlaces y situar pares libres. Ver cómo la geometría cambia la suma de dipolos. |
| 4. Formulación | 11–16 | 11 | SVG fichas de iones con símbolos, cargas y grupos completos. | Unir proporciones mínimas de iones. Escribir automáticamente subíndices y paréntesis al repetir grupos. |
| 5. Reacciones | 17–22 | 17, 18, 19, 21, 22 | SVG banco molecular, sobrantes e indicador de valoración. | Formar lotes de producto hasta que falte un reactivo. Dosificar con la llave de la bureta y observar el entorno de la equivalencia. |
| 6. Carbono | 23–27 | 24, 26, 27 | SVG esqueletos enlazables. PNG objeto de plástico para polímeros. | Reorganizar la cadena manteniendo valencias, encajar grupos funcionales y repetir una unidad para ver qué enlaces cambian. |
| 7. Cinemática | 28–32 | 29, 30, 31, 32 | PNG pelota y coche. SVG registro estroboscópico. | Dar dirección al vector inicial y soltar. Comparar alturas, tiempos y gráficas en el mismo sistema de referencia. |
| 8. Dinámica | 33–37 | 33, 34, 35, 36, 37 | PNG cajón. SVG rampa articulada, poleas y cuerdas. | Elevar el extremo de la rampa y soltar. En poleas, colgar masas y mantener la longitud de cuerda. |
| 9. Gravitación | 38–41 | 38, 39, 40, 41 | PNG Tierra y Luna. SVG órbitas, iluminación y vectores. | Mover el satélite y orientar la velocidad. Relacionar el punto de vista terrestre con la porción lunar iluminada. |
| 10. Trabajo y energía | 42–46 | 42, 43, 44, 45, 46 | PNG trineo. SVG cuerda, recorrido y balance de energía. | Cambiar la dirección del tirón y arrastrar. Separar el trabajo de fuerzas individuales del cambio de energía cinética. |
| 11. Calor | 47–50 | 47, 48, 49, 50 | PNG puente con junta y calorímetro. SVG niveles y dilatación. | Introducir una muestra o situar la separación entre tramos. Comprobar el equilibrio térmico o el cierre de la junta. |
| 12. Ondas | 51–55 | 51, 52, 53, 54, 55 | PNG altavoz y prisma. SVG cuerda, frentes y rayos. | Pulsar la cuerda, separar crestas o girar la fuente. Distinguir vibración local de propagación. |

### 1.º Bachillerato · [fq1b](../src/components/lesson/notebook/fq1b/) · 54 lecciones

| Tema | Lecciones | Revisar | Ilustraciones propuestas | Gesto y efecto que debe verse |
|---|---|---|---|---|
| 1. Estructura atómica | 01–04 | 01, 02, 03 | SVG niveles de energía, espectro y orbitales. | Mover electrones entre niveles permitidos. Asociar el salto a la raya emitida y comprobar ocupaciones. |
| 2. Sistema periódico | 05–07 | 06, 07 | SVG tabla compacta y radios a escala común. | Emparejar elementos en la tabla y superponer sus capas. Comparar tendencias dentro de una familia o periodo. |
| 3. Enlace | 08–12 | 08, 09, 10, 11, 12 | SVG Lewis, geometría espacial y red metálica. | Repartir electrones, rotar la molécula y sumar los dipolos. Distinguir polaridad de enlace y polaridad molecular. |
| 4. Formulación | 13–16 | 13, 14 | SVG grupos enlazados con estados de oxidación visibles. | Construir un compuesto neutro y observar la nomenclatura que produce. Mantener intactos los iones poliatómicos. |
| 5. Cantidad de sustancia | 17–20 | 17, 18, 19, 20 | PNG balanza y espátula. SVG proporciones y paquetes de partículas. | Pesar porciones, agrupar en la relación entera mínima y comparar masas a igual número de partículas. |
| 6. Gases y disoluciones | 21–25 | 21, 22, 23, 24, 25 | SVG pistón y matraz aforado. PNG soporte de laboratorio. | Comprimir un gas manteniendo fija la variable indicada o enrasar una disolución. Marcar los puntos experimentales en la curva. |
| 7. Reacciones | 26–30 | 26, 27, 28, 30 | SVG partículas sobrantes, electrodos y reacción global. | Acoplar reactivos, intercambiar electrodos o añadir gotas virtuales. Mostrar el limitante, sentido de electrones o cambio de pH. |
| 8. Orgánica | 31–35 | 31, 32, 33, 34, 35 | SVG cadena editable con numeración derivada. | Construir isómeros sin variar la fórmula. Comprobar conectividad para detectar duplicados girados. |
| 9. Cinemática | 36–40 | 36, 37, 38, 39, 40 | PNG barca y pelota. SVG corriente, trayectoria y vectores. | Orientar la proa y soltar la barca. Componer velocidades y señalar el punto real de llegada. |
| 10. Dinámica | 41–45 | 41, 42, 43, 44, 45 | PNG dos carros. SVG muelles, cuerdas y diagrama de cuerpo libre. | Cargar carros y soltarlos. En choques, comparar momento antes y después. En rampas, dibujar componentes sobre ejes locales. |
| 11. Trabajo y energía | 46–50 | 46, 47, 48, 49, 50 | PNG vagoneta. SVG muelle deformable y curva de fuerza. | Comprimir y soltar. Relacionar el área bajo la curva con la energía almacenada y la altura alcanzada. |
| 12. Gravitación | 51–54 | 51, 52, 53, 54 | PNG satélite. SVG elipses, áreas barridas y energía orbital. | Mover el cuerpo por la elipse y comparar áreas en tiempos iguales. Probar distintas velocidades tangenciales. |

### 2.º Bachillerato · Física · [fis2b](../src/components/lesson/notebook/fis2b/) · 52 lecciones

| Tema | Lecciones | Revisar | Ilustraciones propuestas | Gesto y efecto que debe verse |
|---|---|---|---|---|
| 1. Campo gravitatorio | 01–06 | 01, 02, 03, 04, 05, 06 | SVG masas, punto de prueba, equipotenciales y órbitas. | Desplazar la sonda hasta anular el campo y contrastar el potencial allí. Ajustar la velocidad para otra órbita. |
| 2. Campo eléctrico | 07–11 | 07, 08, 09, 10, 11 | SVG cargas, superficie gaussiana y líneas de campo. | Mover las cargas a través de la superficie y ver qué cambia en el flujo total. Seguir una carga de prueba. |
| 3. Campo magnético | 12–16 | 12, 13, 14, 15, 16 | PNG imán. SVG brújula, hilo y trayectorias. | Girar el vector velocidad respecto al campo. Invertir corriente o carga y observar el sentido de la fuerza. |
| 4. Inducción | 17–21 | 17, 18, 19, 20, 21 | PNG imán y bobina como cuerpos separados. SVG espiras y galvanómetro. | Acercar, detener y retirar el imán. La aguja debe volver a cero cuando el flujo deja de cambiar. |
| 5. Ondas | 22–27 | 22, 23, 24, 25, 26, 27 | SVG oscilador, cuerda y dos focos coherentes. | Separar focos o desplazar un extremo fijo. Ubicar un nodo y comparar el movimiento de dos puntos. |
| 6. Sonido | 28–31 | 28, 29, 30 | PNG diapasón y emisor móvil. SVG frentes y espectro. | Mover emisor y receptor. Mostrar los intervalos entre llegadas y comparar armónicos a igual fundamental. |
| 7. Óptica | 32–37 | 32, 33, 34, 35, 36, 37 | PNG vela de perfil. SVG lentes, rayos principales, pantalla y rendijas. | Desplazar objeto y pantalla para enfocar. Diferenciar imágenes reales de prolongaciones virtuales. |
| 8. Relatividad | 38–41 | 39, 40, 41 | PNG vagón. SVG reloj de luz y dos sistemas de referencia. | Colocar relojes y marcar sucesos comunes. Comparar intervalos indicando quién mide el tiempo propio. |
| 9. Cuántica | 42–46 | 42, 43, 44, 46 | PNG lámpara. SVG fotones, detector y espectro. | Intercambiar filtros y variar por separado frecuencia e intensidad. Observar umbral y energía máxima en el modelo. |
| 10. Nuclear y partículas | 47–52 | 49, 50, 51, 52 | SVG núcleos, líneas temporales y trazas esquemáticas. | Construir balances de carga y número másico. Superponer recuentos en intervalos de semivida. |

### 2.º Bachillerato · Química · [qui2b](../src/components/lesson/notebook/qui2b/) · 41 lecciones

| Tema | Lecciones | Revisar | Ilustraciones propuestas | Gesto y efecto que debe verse |
|---|---|---|---|---|
| 1. Estructura atómica | 01–04 | 01, 02 | SVG niveles, orbitales y espines. | Repartir electrones y formar el ion. Mostrar la regla incumplida sobre el orbital afectado. |
| 2. Sistema periódico | 05–08 | 05, 06 | SVG capas concéntricas y tabla enlazada. | Retirar electrones sucesivos y relacionar el salto energético con el cambio de capa. |
| 3. Enlace | 09–14 | 09, 10, 12, 13, 14 | SVG ciclo energético, pares de electrones y vectores dipolares. | Cerrar el ciclo con flechas orientadas o disponer pares en el espacio. Comprobar energía o geometría. |
| 4. Termodinámica | 15–19 | 15, 16, 17, 18, 19 | PNG calorímetro. SVG caminos energéticos y diagrama de Gibbs. | Invertir y combinar etapas de Hess hasta reproducir la reacción global. Actualizar signos y cantidades. |
| 5. Cinética | 20–23 | 20, 21, 22 | SVG trazas concentración-tiempo y perfiles de activación. | Superponer ensayos que difieran en una variable. Comparar rutas catalizadas conservando los extremos energéticos. |
| 6. Equilibrio | 24–28 | 24, 25, 26, 28 | SVG recipiente, especies y velocidades opuestas. | Cambiar el volumen del recipiente o añadir una especie. Distinguir el salto inicial del reajuste hasta equilibrio. |
| 7. Ácido-base | 29–33 | 30, 32, 33 | SVG pares conjugados, bureta y curva de valoración. | Transferir un protón o dosificar con la llave. Distinguir equivalencia y viraje del indicador. |
| 8. Redox | 34–38 | 34, 35, 37 | PNG láminas metálicas. SVG puente, cables e iones. | Conectar la pila y seguir la carga por cada medio. Repartir electrones para compensar semirreacciones. |
| 9. Orgánica | 39–41 | 41 | SVG modelo espacial, espejo y cadena de polímero. | Girar moléculas para contrastar superposición. Ensamblar unidades repetitivas respetando la conectividad. |

## Cierre de cada lote a cargo del modelo ejecutor

- Revisar cada hoja, sus pasos y los casos extremos en escritorio. Probar con ratón, teclado y movimiento reducido. Revisar a 768, 1366 y 1920 px y en la ventana flotante si afecta al gesto. Comprobar que la ilustración no oculta las cotas ni los destinos.
- Usar las pruebas del tema en `src/tests/unit/lesson/notebook-*.test.tsx`. Cubrir el estado inicial, una solución construida, un intento incorrecto, reinicio y restauración. Si se añade una pieza, probar su lógica y el gesto sobre ella. Ejecutar Vitest del lote, ESLint de ficheros tocados y `npx tsc --noEmit`. Informar de los resultados reales y de cualquier fallo ajeno.
- Anotar aquí por lote el curso y los números, qué se conservó, qué se modificó, qué PNG se crearon o siguen pendientes, comprobaciones y siguiente lote. Si una propuesta se descarta, explicar en una frase la razón didáctica. Evitar repetir el inventario general.

## Registro

- L31–35 · Equipo lunar seleccionable y dinamómetros con escala, pesa que mueve el muelle, empujador de compresión, tercera fuerza con sentido y escala, programador de seis horas por medias horas. Los dibujos se mantienen en SVG.
- Pendiente para el modelo económico · comprobar ratón, teclado, reinicio y restauración en escritorio. L31 probar dos combinaciones de 10 kg y verificar 98 N y 16 N. L32 comprobar 13 cm con 6 N. L33 pasar de 30 a 45 N y comparar la resultante. L34 comprobar los dos sentidos y el equilibrio a +30 N. L35 elegir seis medias horas seguidas y seis separadas, ambas deben producir 6 kWh. Ejecutar pruebas, ESLint y TypeScript. Siguiente bloque L36–40.

- L26–30 · Reloj de duración y bicicleta a los 30 minutos, fotografías del coche en tres instantes, paseantes sincronizados con las gráficas y referencia radial para la fuerza de 50 N. Los dibujos variables se resuelven en SVG.
- Pendiente para el modelo económico · comprobar teclado, ratón, reinicio y vista de escritorio. L26 verificar media hora y 2 h. L27 probar salida de 10 m y velocidad de 15 m/s, también el extremo de 150 m. L28 comprobar regreso al origen y línea horizontal. L29 revisar «Ver cruce» antes y después de mover B, incluido el encuentro a los 8 s en 80 m. L30 comprobar componentes 30 N y 40 N, posiciones negativas y rótulos. Ejecutar pruebas, ESLint y TypeScript. Siguiente bloque L31–35.

- L21–25 · Encaje de parejas de átomos, bandejas de moléculas con recuento por lado, matraz con proporciones corregidas, pesas de 1 g y bicicleta con escala de 50 m. El banco de amoniaco se conserva. No hacen falta PNG nuevos.
- Pendiente para el modelo económico · comprobar con teclado y ratón las parejas y las zonas llenas en L21, la reacción 4 H₂ + 2 O₂ → 4 H₂O en L22, la balanza tarada y el banco de L23, el equilibrio con dos pesas en L24 y los extremos de la calle, el origen y la llegada a +100 m en L25. Revisar rótulos en escritorio, ejecutar pruebas, ESLint y TypeScript. Siguiente bloque L26–30.

- L16–20 · Comparación de capas y nube de probabilidad. Protones y electrones con signo. Transferencia de partículas entre átomo y reserva, cesión de electrones de la última capa, ficha de cloro sobre la tabla corta y montaje de metano con átomos sobrantes separados. Se conservan los carriles de otros temas hasta revisarlos.
- Pendiente para el modelo económico · comprobar las cinco lecciones en escritorio, con teclado y ratón. Verificar los extremos de cada reserva, carbono-14 neutro (6, 8, 6), magnesio con 10 electrones, Cl en periodo 3 y grupo 17 y CH₄ con 16 u. Probar restauración de la posición del Cl, cambio de capa al retirar electrones y exceso de H. Ejecutar pruebas, ESLint y TypeScript. Revisar también el teclado de L07–10 por compartir `Agarre`. Siguiente bloque L21–25.

- Base local previa al plan · `fq2` L06 y L23 tienen pilotos de laboratorio de densidad y banco de reacción. Queda por revisar su cobertura visual completa.
- 16/12/2026 · `fq2` L07–10 implementadas por GPT-6 Luna en local. Ilustración SVG con émbolos, columna de termómetro, flechas de transición y mesetas manipulables. Agarre compartido en [Agarre.tsx](../src/components/lesson/notebook/interactivos/Agarre.tsx). Sin PNG nuevos.
- El ejecutor informó de 12 pruebas superadas, ESLint y TypeScript correctos antes de los ajustes finales de codificación y textos. Tras corregir el error 500 inspeccionó las cuatro vistas en Chrome con HTTP 200. Pendiente recorrer cada reto hasta el final con ratón y teclado y volver a comprobar la versión final.
- 16/12/2026 · `fq2` L01–05, pasada de ilustración SVG. Olla común con marcas de volumen, mesa con tres metros graduados, lápiz y cronómetros, muelle con carga vinculada a la tabla y gráfica, instrumentos de laboratorio y menisco alineado con 42 mL. El lápiz y los cronómetros quedan resueltos en SVG. No generar PNG para esas piezas.
- Revisión local L06–10 · conservar el laboratorio de densidad. L07 distingue la compresión del aire y la resistencia del agua. L08 empareja las dos escalas al mover la columna. L09 mantiene las puntas orientadas con sus curvas. En L10, calentar y reconstruir la gráfica a partir de nueve observaciones. La creatividad corresponde al diseño del ejercicio. La corrección depende de las magnitudes y relaciones físicas.
- Pendiente para el ejecutor económico · comprobar L01–10 en escritorio, revisar los retos con ratón y teclado y ejecutar las verificaciones del proyecto. En L04 comprobar la correspondencia entre fila, carga y punto en cada paso. En L05 distinguir el borde a 43 mL del fondo a 42 mL. En L07 el agua permanece a 60 mL. En L10 comparar las lecturas repetidas, volver atrás, repetir y comprobar las mesetas de 60 y 140 °C.
- Revisión local L11–15 · L11 conserva el montaje de agua, con indicaciones de teclado. L12 usa sobres, balanza tarada y vasos a escala. L13 compara el precipitado entre pasos. L14 presenta tres momentos de una destilación simplificada. L15 incorpora una bandeja de metales y un esquema de potabilización. No quedan PNG necesarios para estos cambios.
- Verificación pendiente L11–15 · comprobar con ratón y teclado y ejecutar pruebas, ESLint y TypeScript. L12 comparar 5 + 15 y 10 + 10, límite de 60 g y vaso nuevo. L13 comprobar 30 y 35 °C y el extremo de 0 °C. L14 revisar los tres vasos y la distinción entre enriquecimiento y pureza. L15 restaurar una partida anterior y verificar que cualquier distribución de 18 piezas de oro da 75 %. Siguiente revisión en L16.

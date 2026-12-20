# Tecnología, Tecnología Industrial e Ingeniería

[Índice de diseño](README.md) · [Tecnología de ESO](../tecnologia-1-eso.md) · [Tecnología e Ingeniería I](../tecnologia-ingenieria-1.md) · [Ampliación de II](../tecnologia-ingenieria-2.md)

**Dirección visual.** Una mesa de prototipos con tres momentos reconocibles por el dibujo. En montaje destacan los anclajes. En prueba quedan visibles los componentes y los instrumentos. En diagnóstico se superponen la posición inicial y el primer fallo. Mantener el mismo encuadre para que el alumno pueda explicar qué cambió. Todos los ensayos son simulaciones de aula.

La primera propuesta amplía una libreta. Las demás enlazan con sus lecciones actuales del catálogo de diapositivas. Al llevarlas a libreta, conservar los pasos de teoría que funcionen y trasladar únicamente el mecanismo que tenga valor didáctico.

<a id="curso-16"></a>

## Tecnología · 1.º ESO · El puente que aguanta de un lado

[Triangulación](../../src/components/lesson/notebook/tec1/L28Triangulacion.tsx) · `triangulacion-estructuras` · `tec1-28`

> Un marco cuadrado solo admite cables en las diagonales. Debe resistir empujes desde los dos lados.

**Escena.** Ampliar el reto existente de rigidizar un marco. Uniones articuladas, base fija y dos carretes. El alumno tiende un cable entre dos nudos y empuja la parte superior. El cable tenso se dibuja recto, el flojo forma una curva. Una silueta gris conserva el rectángulo original.

**Comprobar.** Modelo plano de barras rígidas y cables ideales que solo trabajan a tracción, ajustados sin holgura en reposo. Ensayar ambos sentidos. Una diagonal de cable solo bloquea el movimiento que la alarga. Dos cables cruzados sin unión central bloquean ambos. Si solo pasa una prueba, repetir el empuje contrario en cámara lenta y señalar el cable que se afloja.

**Otra vuelta.** Sustituir los dos cables por una sola barra que resista tracción y compresión. Comparar por qué cambia el mínimo de piezas. No trasladar aquí la restricción de diagonales sin cruces del reto anterior.

<a id="curso-17"></a>

## Tecnología · 2.º ESO · La primera orden equivocada

[Pruebas y depuración](../../src/data/lessons/tecnologia-2-eso/06-programacion/07-depuracion-pruebas-2eso.ts) · `depuracion-pruebas-2eso`

> Un robot clasifica correctamente las piezas pequeñas y grandes. Con una pieza del tamaño justo se equivoca. Encuentra la primera orden que lo desvía.

**Escena.** La cinta del taller avanza una pieza por pulso. Al lado, el programa se dibuja como un recorrido de bloques. El alumno deja una pinza de pausa en una bifurcación, avanza una orden y puede intercambiar fichas de comparación. Al reanudar, quedan juntas la ruta prevista y la real hasta el punto donde se separan.

**Comprobar.** Las longitudes de 20 mm o más deben ir a B. Con un comparador «mayor que 20», las piezas de 19 y 21 pasan, la de 20 falla. Pedir primero que elija una pieza capaz de revelar el error. Después verificar la reparación con 0, 19, 20, 21 y 35. Aceptar cualquier programa permitido que clasifique correctamente todo el dominio de enteros de 0 a 35.

**Otra vuelta.** Cambiar a longitudes con décimas. La reparación «mayor que 19» deja de servir. La pieza de 19,5 mm proporciona el contraejemplo.

<a id="curso-18"></a>

## Tecnología · 3.º ESO · Un depósito que recuerda

[Sistemas programables y automatismos por estados](../../src/data/lessons/tecnologia-3-eso/05-control-automatizacion/06-automatismos-estados-programables-3eso.ts) · `automatismos-estados-programables-3eso`

> El nivel oscila alrededor de una marca y la bomba se enciende y apaga continuamente. Diseña un control que recuerde qué estaba haciendo.

**Escena.** Depósito transparente, dos detectores físicos y dos tarjetas de estado, llenar y esperar. El alumno engancha cada detector al cambio de estado que debe provocar. Antes de probar, recorre con una gota el camino de una lectura. El registro de órdenes se alinea con la altura del agua.

**Caso de prueba.** Encender al llegar al 30 % o menos, apagar al llegar al 70 % o más. En medio se conserva el último estado. Partiendo de bomba apagada, la secuencia 50, 29, 50, 71, 50 produce apagada, encendida, encendida, apagada, apagada. Si trata todos los 50 por igual, apilar esas tres fotografías y revelar la orden anterior. Verificar también los valores exactos 30 y 70.

**Otra vuelta.** Trasladar la misma idea a una persiana con dos niveles de luminosidad. Cambiar los nombres y el sentido de la acción para comprobar que entiende la memoria del sistema.

<a id="curso-19"></a>

## Tecnología · 4.º ESO · La pieza que solo encaja en pantalla

[Software de diseño y simulación](../../src/data/lessons/tecnologia-4-eso/08-taller-simulacion-fabricacion/03-simulacion-tolerancias-software-4eso.ts) · `simulacion-tolerancias-software-4eso`

> La bisagra digital gira. Una parte de la serie fabricada se atasca. Garantiza el encaje de todas las parejas admitidas.

**Escena.** Vista explotada de eje y alojamiento. Al separar las piezas se abre una sección con sus bandas de tolerancia. El alumno toma las piezas límite de una bandeja de fabricación, las prueba por parejas y cambia el plano eligiendo entre cotas disponibles. Exagerar la holgura solo en la lupa, rotulada «ampliación».

**Caso de prueba.** Eje de 9,90 a 10,10 mm y agujero inicial de 10,00 a 10,20 mm. La peor combinación da −0,10 mm de holgura diametral. Se exige entre 0,05 y 0,50 mm. Un agujero de 10,15 a 10,35 mm funciona en todo el intervalo, con extremos 0,05 y 0,45 mm. Si el alumno agranda sin límite, enseñar el juego de la pareja más holgada. Calcular en centésimas enteras.

**Otra vuelta.** Fijar el plano del agujero y permitir elegir el eje. Introducir el coste de estrechar la tolerancia solo después de asegurar el encaje.

<a id="curso-20"></a>

## Tecnología Industrial II · Una secuencia que se queda a medias

[Mando de cilindros y ejemplos prácticos](../../src/data/lessons/tecnologia-industrial-2-bachillerato/08-automatizacion-neumatica/10-mando-cilindros-ejemplos.ts) · `mando-cilindros-ejemplos`

> Una pinza sujeta la pieza y un segundo cilindro la marca. Al comenzar el retorno, la pieza se suelta antes de tiempo.

**Escena.** Esquema neumático simplificado, corte lateral de los dos actuadores y cronograma alineado. El alumno engancha los finales de carrera a las transiciones del ciclo. El aire se representa con frentes de color y flechas. El reproductor permite parar exactamente en un cambio.

**Comprobar.** En el modelo virtual, A sujeta y B marca. Desde ambos retraídos se pretende A+, B+, B−, A−. No autorizar avance de B hasta confirmar A extendido ni liberar A antes de confirmar B retraído. Variar la duración de cada carrera y ensayar dos ciclos seguidos. Si el circuito funciona solo con tiempos nominales, congelar el primer instante de liberación prematura y señalar qué señal faltaba. La práctica trata sobre lógica de secuencia, sin certificar un diseño industrial real.

**Otra vuelta.** El detector de retorno de B deja de responder. Pedir que localice la señal ausente en la traza, manteniendo el simulador parado. Reutilizar el cronograma en control secuencial.

<a id="curso-21"></a>

## Tecnología e Ingeniería I · La caja de cambios transparente

[Engranajes y trenes de engranajes](../../src/data/lessons/tecnologia-ingenieria-1-bachillerato/03-sistemas-mecanicos/03-engranajes-trenes-engranajes.ts) · `engranajes-trenes-engranajes`

> Una entrada gira a 120 r/min. La salida debe dar una vuelta por cada seis de entrada y conservar el sentido. Hay dos huecos de montaje.

**Escena.** Engranajes con un diente de referencia, dos etapas y eje intermedio visible de frente y de perfil. El alumno empareja ruedas, desliza cada soporte hasta engranar y decide qué dos ruedas quedan solidarias al mismo eje. Una vuelta manual deja una marca en cada eje.

**Comprobar.** Modelo ideal con módulo común y centros ajustables. Una etapa 12 → 36 y otra 15 → 30 dan 120 × 12/36 × 15/30 = 20 r/min. Dos contactos exteriores conservan el sentido. Si coloca las cuatro ruedas en una cadena simple, pintar las dos ruedas que deberían compartir velocidad angular y comparar las marcas tras seis vueltas. Aceptar otros montajes que satisfagan geometría, relación y sentido.

**Otra vuelta.** Retirar la tapa de una caja montada y pedir que se cambie el sentido sin cambiar la magnitud de la relación. Incorporar una rueda intermedia y verificar el espacio que ocupa.

<a id="curso-22"></a>

## Tecnología e Ingeniería II · ampliación · La corriente que sobra

[Mejorar el factor de potencia](../../src/data/lessons/tecnologia-ingenieria-2-bachillerato/03-corriente-alterna/04-correccion-factor-potencia-ti2.ts) · `correccion-factor-potencia-ti2`

> La carga debe seguir realizando el mismo trabajo. Reduce la corriente de la línea sin pasar a un comportamiento capacitivo.

**Escena.** Receptor inductivo, banco virtual de compensación y triángulo de potencias sobre una misma mesa. Cada módulo que se conecta retira un tramo vertical de Q. La base P permanece fija y la hipotenusa S cambia de longitud. Una sombra conserva el triángulo original.

**Caso de prueba.** Modelo monofásico sinusoidal. P = 4 kW, Q = 3 kvar y S = 5 kVA. Ofrecer módulos de 0,5, 1, 2 y 4 kvar, uno de cada tipo. Se pide factor de potencia al menos 0,95 con Q final no negativa y la menor compensación instalada. Retirar 2 kvar deja Q = 1 kvar y S = √17 kVA, con factor ≈ 0,970. Retirar 1,5 kvar se queda en ≈ 0,936. Si instala 4 kvar, señalar que Q ha cambiado de signo aunque el factor en valor absoluto sea alto.

**Otra vuelta.** Disminuye la demanda de la carga. El alumno elige qué módulos desconectar. Separar visualmente corriente, potencia activa y reactiva para evitar que interprete una menor corriente como una reducción automática del trabajo útil.

## Piezas compartidas y segunda línea de ideas

| Pieza | Segunda aplicación | Condición de calidad |
| --- | --- | --- |
| Ensayo reversible | Comparar dos diseños de torre con el mismo inventario de barras | Repetir exactamente la misma carga y punto de aplicación |
| Depurador por pulsos | Seguir un dato erróneo desde el sensor hasta el actuador | Parar en la primera lectura que pueda explicar el fallo |
| Sección con lupa | Comprobar un acoplamiento impreso en 3D tras cambiar la orientación de capas | No mezclar ampliación gráfica con cambio de medida |
| Ejes vinculados | Invertir una transmisión por correa y contrastarla con un par de engranajes | Mantener las referencias de giro al cambiar de vista |
| Triángulo de potencias | Conectar con el diagrama de capacidad de Máquinas Eléctricas | Indicar expresamente el convenio de signos de cada máquina |

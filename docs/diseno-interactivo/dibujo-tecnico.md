# Dibujo Técnico I y II

[Índice de diseño](README.md) · [Mesa de dibujo](../dibujo-tecnico.md) · [Renovación de prácticas](../dt1-renovation.md) · [Construcciones locales](../../src/components/lesson/bench/)

**Dirección visual.** Conservar la mesa, los instrumentos y los pasos de construcción. En primer plano, la lámina limpia. En una segunda capa, las auxiliares que justifican el resultado. Una tercera capa temporal sirve para probarlo. Un solo interruptor permite comparar el trazado terminado y el proceso. Los mandos de reproducción y la ayuda quedan fuera del área de dibujo.

<a id="curso-23"></a>

## Dibujo Técnico I · La junta que parecía tangente

[Enlace de líneas I](../../src/data/lessons/dibujo-tecnico-1-bachillerato/08-tangencias/06-enlaces-dos-rectas-dt1.ts) · `enlaces-dos-rectas-dt1`

> Dos tramos rectos se unen por un arco. Una pieza que sigue el contorno da un pequeño salto de dirección en una de las juntas. Reconstruye el enlace.

**Por qué merece una práctica propia.** La lección ya contiene construcciones entre dos rectas. Aquí se parte de un arco defectuoso y se pide una prueba geométrica. Un encaje visual convincente puede esconder un cambio de dirección.

### Cómo se ve

- **Lámina inicial.** Dos semirrectas perpendiculares, cota de radio 20 mm y un arco que enlaza sus extremos con un centro mal situado. Un cursor de inspección recorre la línea con una pequeña flecha tangente.
- **Al buscar el fallo.** El cursor se detiene justo antes y después de la junta. La ampliación muestra las dos direcciones y conserva la posición del punto. Separar el caso de discontinuidad de posición del de discontinuidad de dirección.
- **Al reparar.** Usar las paralelas a distancia 20 mm, hallar el centro, bajar las perpendiculares a las rectas y trazar el arco con el compás. El arco defectuoso queda en papel vegetal y se puede ocultar.
- **Al comprobar.** Se retiran las auxiliares, el cursor pasa por las dos juntas y los radios se despliegan únicamente en el punto que incumpla la tangencia.

### Caso de referencia

Dos semirrectas desde el origen, una sobre x positiva y otra sobre y positiva. Se pide el enlace interior corto. Centro (20, 20), contactos (20, 0) y (0, 20), cuarto de circunferencia de radio 20 mm. Para el defecto inicial se puede usar un arco de centro (18, 18) con los mismos extremos. La trayectoria es continua en posición, pero falla la tangencia y tampoco se cumple la cota.

Validar radio, contacto con ambas semirrectas, perpendicularidad de cada radio a su recta y selección del arco corto. Aceptar construcciones auxiliares distintas. Usar magnitudes del plano, independientes del zoom. Ajustar los puntos exactos al capturar una intersección. En el caso de referencia, probar un error de 1 mm, el arco largo y el reflejo en otro cuadrante.

**Ayuda.** La primera pista deja una sola escuadra sobre el contacto defectuoso. La segunda prolonga la normal sin dibujar el centro. Resolver reproduce las auxiliares en una copia de la lámina y luego devuelve el dibujo original. Para comprobar transferencia, cambiar las rectas a un ángulo de 60°.

<a id="curso-24"></a>

## Dibujo Técnico II · El corte que no cabe en su sombra

[Secciones planas de poliedros](../../src/data/lessons/dibujo-tecnico-2-bachillerato/11-diedrico-poliedros-secciones/03-secciones-poliedros-plano-proyectante-dt2.ts) · `secciones-poliedros-plano-proyectante-dt2`

> El taller necesita una plantilla de la cara de corte. Alguien ha enviado la planta. Comprueba si sirve y entrega la forma real.

**Escena.** Mantener el diédrico como espacio de trabajo principal. Una maqueta auxiliar enseña solo la pieza y el plano secante. Al pulsar una arista se identifica la misma arista en las dos vistas mediante marcas cortas, aunque sus extremos coincidan en una proyección.

### Secuencia de trabajo

1. **Predecir.** Marcar las aristas que corta el plano antes de activar la sección de la maqueta. La cámara no resuelve la práctica.
2. **Construir.** Localizar los vértices en alzado, llevarlos a planta y unir solo puntos que compartan una cara. Si hay dos candidatos sobre una misma proyectante, identificar la arista de origen.
3. **Abatir.** Elegir la charnela y transferir distancias verdaderas. Al levantar una esquina de la plantilla se ve el giro alrededor de la charnela. La cara conserva sus dimensiones.
4. **Probar.** Apoyar la plantilla sobre el corte. Si se entregó la planta, dos bordes coinciden y aparece una franja sin cubrir. Dejar que el alumno mida la franja.

### Caso de referencia

Prisma recto de base 40 × 30 mm y altura 50 mm. Coordenadas de base 0 ≤ x ≤ 40, 0 ≤ y ≤ 30. El plano z = 10 + 0,75x corta las cuatro aristas verticales a alturas 10, 40, 40 y 10 mm en orden perimetral. La planta mide 40 × 30 mm. La forma real es un rectángulo de 50 × 30 mm porque √(40² + 30²) = 50. La franja que falta mide 10 × 30 mm si se alinea un borde de 30 mm.

**Comprobar.** Validar pertenencia al plano y a la arista, orden cíclico y longitudes de la sección abatida. Admitir cualquier vértice de inicio y ambos sentidos. Una silueta correcta con correspondencias de vértices equivocadas requiere corregir las proyectantes. Si el plano pasa por un vértice, unificar las intersecciones coincidentes.

**Otra vuelta.** Cambiar a un corte horizontal. La planta ya sirve. Pedir que se justifique mediante la orientación del plano y la coincidencia de medidas. Después trasladar la misma herramienta a la sección de la pirámide que ya aparece en la lección.

## Otras prácticas con los mismos instrumentos

| Encargo | Acción decisiva | Cómo se comprueba |
| --- | --- | --- |
| Dos piezas con las mismas dos vistas | Construir dos sólidos distintos que compartan alzado y planta | Proyectar ambas piezas y pedir la vista mínima que las distingue |
| El plano que admite dos fabricaciones | Quitar una cota y fabricar dos piezas que cumplan las restantes | Superponer las piezas y colocar la cota que elimina la ambigüedad |
| Reconstruir una perspectiva | Prolongar dos familias de aristas y marcar un horizonte común | Introducir una arista falsa y descubrir cuál no converge con su familia |
| La pieza de chapa | Elegir por dónde abrir un sólido y plegar su desarrollo | Detectar solapes, ausencia de caras y uniones que no alcanzan su pareja |

## Decisión técnica

Probar primero el cursor de tangencia sobre [las construcciones de tangencias](../../src/components/lesson/bench/construcciones-tangencias.ts). La detección se puede ensayar con geometría bidimensional. Para la segunda práctica, separar la intersección matemática y la visualización 3D. Si aún no hay maqueta interactiva, una secuencia axonométrica de tres posiciones calculadas permite comprobar la lectura del abatimiento.

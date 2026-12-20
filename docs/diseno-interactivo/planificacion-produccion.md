# Planificación y Control de la Producción

[Índice de diseño](README.md) · [Catálogo de la asignatura](../../src/content/university/catalog.ts) · [Componentes de planificación](../../src/components/lesson/notebook/uni-pcp/)

**Dirección visual.** El taller se representa como un tablero de planificación profesional. Una orden conserva sus iniciales, muesca y trama en la tabla de tiempos, la cola y el Gantt. Los espacios vacíos de la máquina se pueden inspeccionar igual que las tareas. Al señalar una espera se muestra la operación o el recurso que impide empezar.

<a id="curso-26"></a>

## Dos planes óptimos y un pedido urgente

[Regla de Johnson](../../src/components/lesson/notebook/uni-pcp/S05Johnson.tsx) · `regla-johnson` · `pcp6-05`

> La jefa de turno acepta cualquier plan que termine lo antes posible. Una vez publicado tu plan, el cliente J4 adelanta su entrega. ¿Puedes conservar la hora de cierre?

**Conservar.** La lección ya deja ordenar los cinco trabajos y genera el Gantt. También acepta más de un orden óptimo. La mejora consiste en congelar el primer plan, cambiar una condición y comparar dos decisiones sobre los mismos datos. La lección es la quinta del tema 7 y su clave interna es **pcp6-05**.

### Material de partida

Usar [los tiempos del reto](../../src/components/lesson/notebook/uni-pcp/tema6-datos.ts), [el cálculo de secuencias](../../src/components/lesson/notebook/uni-pcp/seq.ts) y [el Gantt](../../src/components/lesson/notebook/uni-pcp/gantt.tsx). Todos los trabajos están disponibles al inicio, pasan por M1 y después M2 en el mismo orden y no se interrumpen. Cada máquina procesa un solo trabajo a la vez.

| Trabajo | J1 | J2 | J3 | J4 | J5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| M1 | 5 | 1 | 9 | 3 | 10 |
| M2 | 2 | 6 | 7 | 8 | 4 |

### Lo que hace el alumno

1. Coloca las órdenes en la cola y reproduce la jornada. Al pinchar un hueco de M2 puede seguir hacia atrás la dependencia con M1.
2. Guarda un primer plan óptimo. Aparece un plazo para J4 en t = 12. Si ya lo cumple, pedirle que recupere el otro plan óptimo y señale por qué ahora se descarta.
3. Toma una orden y previsualiza su inserción entre otras dos. El tablero conserva en gris las barras que cambian. Las barras no afectadas se quedan inmóviles.
4. Compara los dos planes con la misma escala de tiempo. Entrega el que conserva el cierre y satisface el nuevo plazo. Adjunta como prueba la marca de fin de J4 y la de fin de jornada.

### Corrección y casos de prueba

He comprobado las 120 permutaciones con los datos locales. Hay dos secuencias con duración total mínima 30. La nueva condición distingue ambas.

| Secuencia | Fin de J4 en M2 | Fin de jornada | Lectura |
| --- | ---: | ---: | --- |
| J1, J2, J3, J4, J5 | 30 | 34 | Referencia inicial |
| J2, J4, J3, J5, J1 | 15 | 30 | Óptima antes del cambio. J4 llega tres unidades tarde. |
| J4, J2, J3, J5, J1 | 11 | 30 | Óptima y compatible con el nuevo plazo |

Al terminar el primer objetivo, aceptar ambos óptimos. Al cambiar el encargo, separar «duración del plan» de «cumplimiento del pedido». Si el cierre sigue en 30 y J4 acaba en 15, mantener visible el acierto y sombrear únicamente el tramo de 12 a 15. Resolver intercambia J2 y J4 y reproduce las esperas que cambian. Explicar que la regla de Johnson optimiza la duración en el problema inicial. La fecha de entrega es una condición adicional que aquí se contrasta con los dos óptimos.

**Otra vuelta.** Adelantar el plazo de J4 a 10. Incluso con J4 primero, necesita 3 + 8 = 11 unidades. Permitir entregar una prueba de imposibilidad seleccionando esas dos operaciones. Ofrecer siempre «Volver a mi intento».

## Banco de encargos para los ocho temas

| Tema | Escena y acción | Evidencia para comprobar |
| --- | --- | --- |
| 1 · Modelos lineales | **El pedido que no cabe.** Colocar dos contratos sobre una mesa de recursos y construir las restricciones con sus consumos. | Identificar el primer recurso agotado y enseñar qué combinación vuelve a ser factible. |
| 2 · Previsión | **La última semana está tapada.** Congelar dos previsiones antes de descubrir la demanda siguiente. Repetir con el mismo historial. | Evaluar errores solo en datos posteriores al ajuste. Una tendencia al alza debe poder revelar sesgo aunque el error absoluto parezca pequeño. |
| 3 · Plan agregado | **El almacén tiene fondo.** Mover producción entre meses mediante lotes y ver cómo se ocupa el almacén. | Cerrar el balance de cada mes y comparar coste de inventario y horas extra en dos planes factibles. |
| 4 · Plan maestro y ATP | **La llamada del cliente.** Arrastrar una nueva orden a una semana y reservar la cantidad que se puede prometer. | Recalcular los pedidos comprometidos del intervalo. Si se promete dos veces el mismo lote, superponer las dos reservas. |
| 5 · Capacidad | **La semana imposible.** Desplegar una orden en sus horas por centro y recolocar las operaciones con holgura. | La carga agregada puede caber mientras un centro concreto se satura. Señalar el centro y la semana. |
| 6 · MRP | **El componente compartido.** Seguir un pedido por dos ramas de la lista de materiales hasta la misma pieza. | Acumular las necesidades antes de descontar existencias. Los lanzamientos de los padres determinan la demanda de sus componentes. |
| 7 · Secuenciación | **Dos planes óptimos.** Reprogramar y comparar con el caso desarrollado. | Separar fin de jornada, entrega individual e imposibilidad demostrada. |
| 8 · Excel y bases de datos | **El informe que duplica ventas.** Conectar tablas de pedidos, líneas y cobros. Tocar una fila del informe para ver todas las filas que la producen. | Un pedido con dos líneas y tres cobros puede generar seis combinaciones. Agrupar por pedido antes de unir y comprobar que el importe se conserva. |

## Qué conservar al salir

Un parte breve y reproducible con la tabla de entrada, el plan elegido, la condición que cambió y el efecto sobre los dos indicadores. El profesor podría proyectar dos planes sin nombres y pedir a la clase que encuentre una ventaja de cada uno. Esta extensión se puede probar con ejemplos locales sin depender de datos de alumnos.

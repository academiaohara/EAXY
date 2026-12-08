# Cuaderno matemático: cuatro pilotos

## Encargo y alcance

Implementar los dos textos del usuario como un sistema de hojas de libreta, con manipulación directa, notación rigurosa y lectura de izquierda a derecha. Pilotos: Pitágoras, matrices, derivadas e integrales. No migrar ni reemplazar el catálogo antes de su revisión. La petición ya autoriza construir los prototipos; las decisiones menores de implementación se resuelven en esta tarea.

## Auditoría

Next 16.3.5, React 19, TypeScript, Tailwind 4, KaTeX, Vitest y Playwright. Las lecciones actuales combinan slides, animaciones SVG, herramientas y prácticas. Se conservan sus datos, rutas, corrección y progreso. Reutilizar MathRenderer, utilidades racionales de matrices y fórmulas analíticas cuando proceda. No introducir dependencias.

El checkout original contiene cambios previos extensos, incluidos componentes de cuaderno todavía sin registrar en Git. Se analizan pero no se trasladan ni sobrescriben. El trabajo usa un worktree de origin/main actualizado, rama cursor/cuaderno-matematico-pilotos-3464.

## Decisiones

Se elige una ruta aditiva /aprender/cuaderno con índice y cuatro temas. Alternativas descartadas: reformar LessonContainer ahora afectaría todo el temario; crear cuatro simuladores separados impediría una composición común. La nueva libreta comparte papel, navegación, números editables, puntos arrastrables, planos y desarrollos. Los componentes viven en lesson/notebook y no dependen de la paleta oscura de animaciones.

Una hoja tiene margen, cuadrícula tenue, títulos Caveat y numeración; los conceptos se distribuyen con Grid/Flex, sin coordenadas absolutas para el texto. Cada tema define su número de hojas según el contenido. Vista de una hoja; opción de doble hoja solo en ventanas amplias y sin reducir tipografía. Paginación por flechas, teclado, índice y gesto horizontal desde el papel, excluyendo zonas interactivas. Persistencia local versionada del estado, página y desarrollos. Restablecer construcción no borra otros temas.

Mantener DesktopOnlyGate (768 px), confirmado expresamente por el usuario al resolver la contradicción con el requisito móvil de los textos. Ratón, Pointer Events, teclado y edición exacta funcionan en los tamaños admitidos.

## Contenido y rigor

- Pitágoras: triángulo siempre rectángulo, longitudes y áreas sincronizadas, explicación visual de la igualdad, desarrollo y reto manipulativo.
- Matrices: entradas editables, producto fila-columna, operaciones elementales de Gauss con justificación y transformación lineal vinculada a la base/determinante.
- Derivadas: puntos restringidos a la curva, incrementos, secante y tangente claramente distintos, límite, desarrollo de la definición y reto de pendiente.
- Integrales: límites arrastrables, rectángulos subdivisibles, refinamiento global, estimación y error, integral orientada frente a área geométrica y vínculo con primitiva/acumulación.

El alumno comprueba su comprensión construyendo, sin tests ni preguntas de escribir resultados. Los ejemplos avanzan y retroceden sin esperas. La corrección explica la relación matemática, admite reintentos y se recalcula cuando cambia la construcción.

## Verificación

Pruebas puras para invariantes y casos límite; interacción para edición, navegación sin interferencias, persistencia y reinicio. Revisar en navegador todas las hojas a 768, 1024, 1440 y doble página. Ejecutar lint, suite unitaria, E2E pertinente y build; documentar fallos ajenos si aparecen. Revisión independiente final antes de entrega.

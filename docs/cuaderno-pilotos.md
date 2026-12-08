# Cuaderno matemático: pilotos para revisar

Entrada: `/aprender/cuaderno`. Cuatro rutas: `/pitagoras`, `/matrices`, `/derivadas`, `/integrales` bajo esa entrada. Se enlaza desde Aprender. Los pilotos no sustituyen lecciones existentes ni escriben sus claves de progreso, resultados o currículo. La adaptación del resto del temario queda pendiente de la revisión del nuevo formato.

## Auditoría y reutilización

La base usa Next.js 16.3.5, React 19, TypeScript, SVG y KaTeX. Las lecciones vigentes tienen animaciones de teoría, herramientas y prácticas con navegación y evaluación propias. Se conserva ese sistema; los cuatro temas tienen ya contenido válido que no se elimina. `MathRenderer` proporciona el renderizado matemático accesible. La aritmética racional de `anim/matrices.ts` mantiene exactas las operaciones elementales, y `anim/deriv.ts` proporciona la función y tangente analíticas.

Los pilotos se desarrollaron primero en un checkout separado desde `origin/main`, en la rama `cursor/cuaderno-matematico-pilotos-3464`. Esa vista no incluía todavía el diseño local de Ohara que había dejado Claude. Se corrigió la integración copiando únicamente los 21 archivos nuevos de los pilotos a `C:\Users\34717\Desktop\eaxy` y añadiendo su enlace a la página Aprender existente. La versión de Ohara, sus logotipos, su portada, su navegación, sus estilos y los cambios previos de contenido se conservan. La vista de desarrollo utiliza ahora esa carpeta original.

Verificación de esa integración: 35 pruebas unitarias y 8 pruebas de navegador aprobadas, incluida una comprobación del título y el logo Ohara en portada e índice. Al reiniciar se conservó la antigua caché generada en `.next/dev-before-ohara-preview-20261125`; una caché nueva resolvió el error de carga de fuentes del servidor anterior. Para continuar sobre el diseño actual de Ohara, usar la carpeta original indicada arriba.

## Composición de hojas

`src/components/lesson/notebook/notebook.tsx` contiene el lector y la hoja. Cada tema declara títulos de hoja y una función que compone cada concepto. El texto usa Grid/Flex en orden de lectura; las coordenadas SVG solo sitúan construcciones matemáticas. Se permiten números de hojas diferentes según el contenido. No existe un desplazamiento que recorra toda la lección: solo se muestra la hoja seleccionada, o dos hojas enfrentadas al activar esa opción desde 1700 px.

El papel tiene márgenes propios, cuadrícula sutil, numeración y una anchura máxima. A menor altura de ventana se puede desplazar la hoja actual para conservar el tamaño de letra y las construcciones completas. No se utiliza `zoom` ni se recortan contenidos para llenar una pantalla. El bloqueo de pantallas inferiores a 768 px se mantiene, confirmado por el usuario.

La navegación usa botones, selector de índice, flechas del teclado y gesto horizontal sobre el papel. Los gestos y las flechas no cambian de hoja al editar, operar una matriz o manipular un SVG. Las transiciones son breves y respetan `prefers-reduced-motion`.

## Piezas reutilizables

- `primitives.tsx`: fórmulas KaTeX, anotaciones, números editables, desarrollos reversibles, plano cartesiano y puntos arrastrables. Los puntos usan captura de puntero y conversión por CTM; cada construcción determina sus restricciones. Las flechas mueven el objeto enfocado; Mayús permite un paso mayor.
- `state.ts`: `useNotebookState` publica un estado compartido entre las hojas de un tema, con restauración segura en cliente y fallback en memoria cuando el navegador bloquea localStorage.
- `algebra.ts` y `calculus.ts`: modelos puros, validación de números finitos y condiciones de corrección. Las cotas limitan el coste de las construcciones y el crecimiento de fracciones.
- `notebook.css`: tinta azul, títulos morados, resultados verdes, advertencias rojas y subrayados de rotulador. Una hoja continua sustituye la sucesión de tarjetas. No hay dependencia visual de la paleta oscura de las lecciones actuales.

Las claves tienen el prefijo `eaxy:notebook:v1:`. Cada tema guarda dimensiones, puntos, matrices, operaciones de fila o partición; el lector guarda la última hoja y la preferencia de doble hoja. Los desarrollos tienen su propia clave. Restablecer afecta a las construcciones del tema abierto. Estos datos son locales al navegador y no certifican progreso del curso.

## Qué revisar antes de migrar

Pitágoras une longitudes y áreas, conserva el ángulo recto y muestra dos disecciones con cuatro triángulos congruentes. Matrices conecta entradas, fila/columna, producto, operaciones reversibles y cambio de área/orientación. Derivadas distingue secante y tangente incluso con puntos coincidentes o próximos. Integrales distingue balance orientado y superficie; subdivide rectángulos localmente o todos a la vez y conecta primitiva, acumulación y derivada.

Las prácticas se resuelven construyendo y ajustando objetos. Su corrección explica qué condición matemática falta y se refiere al estado actual. Los ejemplos desarrollados pueden avanzar, retroceder o mostrarse completos sin esperar animaciones.

Para añadir un piloto, crear un componente de tema que use `Notebook`, guardar el estado por encima del render de cada hoja, proporcionar un validador y registrar la ruta y el índice. Partir las expresiones largas en fórmulas o filas lógicas, sin reducir fuentes. Verificar tanto un escritorio amplio como el mínimo de 768 px y la doble hoja.

## Verificación reproducible

```powershell
npm run test:run -- src/tests/unit/lesson/notebook-reader.test.tsx src/tests/unit/lesson/notebook-algebra.test.ts src/tests/unit/lesson/notebook-calculus.test.ts
npx playwright test e2e/notebook-pilots.spec.ts --workers=2
npm run lint
npm run test:run
npm run build
```

Las pruebas de navegador guardan capturas de todas las hojas. `EAXY_CHROMIUM_PATH` permite utilizar un Chromium disponible en el entorno, tal como contempla la configuración de Playwright del proyecto.

Revisión del 25 de noviembre de 2026: 35 pruebas específicas y 7 E2E aprobadas. Se recorren las 20 hojas (4 de Pitágoras, 5 de matrices, 5 de derivadas y 6 de integrales), incluidos los desarrollos completos a 768 px. Se comprueban arrastre real, edición negativa, teclado, precisión de incrementos pequeños, foco tras subdividir, persistencia y restablecimiento. La revisión independiente no deja incidencias materiales abiertas.

La compilación de producción pasa. La suite general ejecutó 21.493 pruebas: 21.492 aprobadas y un fallo en `construcciones.test.tsx`, «en el último paso de la animación el compás recorre la solución, no aparece sola». Ese archivo y sus componentes no se han modificado; la misma prueba pasa al ejecutarla aislada. El lint global conserva 22 errores en 14 archivos anteriores a estos pilotos; el lint de los archivos cambiados pasa. No se ha ampliado el alcance a esa deuda previa.

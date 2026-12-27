<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# EAXY — carpeta única para todos los agentes locales

- Trabaja directamente en la carpeta principal `eaxy` del escritorio. Esta regla también se aplica a los subagentes. Si la sesión empieza en otra copia, comprueba la ruta con `git rev-parse --show-toplevel` y usa la carpeta principal para editar, ejecutar pruebas y arrancar el servidor.
- No crees carpetas auxiliares en el escritorio, ni clones, copias del proyecto o árboles de trabajo adicionales (`git worktree add`) en otra ubicación, salvo petición expresa del usuario.
- Mantén la rama activa y respeta los cambios pendientes de otros agentes. Revisa `git status --short` antes de editar y coordina los cambios en archivos compartidos. No cambies de rama, sincronices, guardes en stash ni descartes trabajo ajeno para aislar tu tarea.
- Si delegas trabajo, indica a cada agente la misma carpeta principal y los archivos que le corresponden.

# EAXY — flujo Git (solo Cloud Agents en entornos independientes)

- Al iniciar tarea: `npm run git:sync-main`, luego rama nueva `cursor/<descripcion>-3464` desde `main` actualizado.
- No reutilizar ramas `cursor/*` viejas salvo continuar una PR explícita; en ese caso, `git:sync-main` antes de editar.
- Antes de push/PR: otra vez `git:sync-main` con working tree limpio.
- Detalle completo: `.cursor/rules/git-workflow.mdc` y `scripts/git-sync-main.sh`.

# EAXY — solo escritorio (sin móvil)

- La plataforma **no** se usa en móvil: bloqueo en `DesktopOnlyGate` (layout raíz), mínimo 768px.
- **No** añadir navegación móvil, modos «desde el móvil», layouts `max-*` para pantallas estrechas ni features solo móvil.
- Reglas completas: `.cursor/rules/desktop-only.mdc`.

# EAXY — entorno de desarrollo

- El arranque del Cloud Agent ejecuta `scripts/agent-bootstrap.sh`: sincroniza `origin/main` y deja `next dev` en http://localhost:3000.
- Sin `.env.local` ni secretos de Supabase, ese script exporta claves locales de relleno y `CONTENT_PREVIEW_MODE=true`. El cliente de Supabase exige URL y clave; el catálogo de `/aprender` sigue siendo el embebido y el progreso queda en el navegador.
- `npx supabase start` necesita Docker y no forma parte de este entorno. Con la salida del CLI, crea `.env.local` para usar Auth y aulas reales.
- Comprobaciones: `npm run lint`, `npm run test:run`, `npm run test:e2e`, `npm run build`.

# EAXY — ilustraciones de lecciones

- **Ilustraciones nuevas de cualquier asignatura: SVG técnico** para teoría, animaciones, escenarios y prácticas. La referencia de acabado es Máquinas Eléctricas (illi university). Usar contornos regulares y evitar el estilo sketch. Pauta completa en **`docs/lesson-illustrations.md`**.
- Los PNG existentes y los encargos antiguos se documentan en `docs/lesson-illustrations.md` y `docs/animaciones-png/README.md`. Al retomar un encargo pendiente, dibujar en SVG.

# EAXY — diapositivas de lección

- Las lecciones en `src/data/lessons/` (pasos `slide`, `bench_task`…) son ya **solo de Dibujo Técnico**; el resto de asignaturas va en libreta. «Repasar» se retiró el 27-12-2026.
- Teoría nueva = paso `type: "slide"`: bloques de texto con forma propia + animación tipo Manim o ilustración. Guía, catálogo de bloques/animaciones y tono (sin tratar al alumno como niño): **`docs/lessons-slides.md`**.
- Animaciones nuevas: `src/components/lesson/anim/` (registro en `registry.tsx`); el test `slide-anim.test.tsx` dibuja todos sus pasos.

# EAXY — al añadir lecciones nuevas

- Antes de escribir la lección, valora si algún concepto de teoría gana con una **herramienta interactiva** dentro de la diapositiva: un manipulable que muestra lo que se enseña y donde el alumno cambia los valores (deslizadores, campos numéricos, botones +/−) y ve el resultado al instante.
- Es **opcional**: solo cuando explorar valores ayude a entender (relaciones, proporciones, signos, escalas, fórmulas con parámetros). No se fuerza en cada diapositiva ni sustituye a la animación ni a los ejercicios.
- Criterios y límites: **`docs/lessons-slides.md`** (sección «Herramienta interactiva en la diapositiva»; regla Cursor: `.cursor/rules/new-lessons.mdc`).
- **Matemáticas como Dibujo**: cada tema tiene un objeto visual (balanza, barras de fracción, fichas de álgebra…). La teoría se explica animándolo, como un PowerPoint, y la práctica es manipularlo (paso `mesa`). **Sin preguntas de «escribe el resultado» ni de test**: si el tema no tiene práctica manipulativa, la lección no lleva pregunta. Guía: **`docs/lessons-slides.md`** → «Matemáticas como Dibujo».

# EAXY — Matemáticas en formato libreta

- **Desde el 25-11-2026, las lecciones de Matemáticas se hacen en formato libreta** (`src/components/lesson/notebook/`, rutas `/aprender/cuaderno/*`). Las antiguas se migran tema a tema. **Desde el 01-12-2026, Física y Química y Tecnología también pasan a libreta**, con las mismas reglas (lecciones en `notebook/fq2/`, `notebook/tec1/`…). Dibujo Técnico no cambia.
- En la práctica («Construye y comprueba») la respuesta **solo se alcanza manipulando el dibujo**, nunca tecleando un número. Notación con `notebook/format.ts`: coma decimal, «=» si es exacto y «≈» solo si se redondea. Matrices con paréntesis.
- En Física y Química, usar contornos regulares y colores planos en las figuras de teoría y práctica. Seguir `docs/lesson-illustrations.md` → «Física y Química».
- En la libreta, integrar las piezas nuevas como componentes SVG. Conservar la escritura manuscrita en las fórmulas y anotaciones. Detalle en `docs/cuaderno-libreta.md`, regla 11.
- **Interactivos** (balanza, ábaco y los que vengan, también los de Física cuando pase a libreta): piezas en `notebook/interactivos/`, dibujadas en el marco 480 × 320 de la hoja y manipuladas sobre el propio dibujo. Reglas y catálogo en `docs/cuaderno-libreta.md` → «Interactivos de la libreta».
- El cuaderno anterior está retirado y archivado en `_archivo/cuaderno-anterior/` (fuera de `src/`, sin compilar): no se recupera ni se amplía.
- **Símbolos manuscritos en la pizarra de ejercicios**: todo símbolo matemático nuevo que se use en `tex` o `answerTex` de un ejercicio y que no exista en la fuente *Caveat* (`latin`) debe tener su versión manuscrita en `src/components/lesson/notebook/ejercicios/hand-math.tsx` (`SHAPES`, `INLINE_GLYPHS`, `MATHBB_GLYPHS` o `handTex`). Lo comprueba automáticamente `src/tests/unit/lesson/notebook-ejercicios-hand-math.test.tsx`.
- Guía, reglas y plan de migración: **`docs/cuaderno-libreta.md`**.

# EAXY — convertir un PDF de libro en un tema

- Receta completa y ejemplo de referencia (unidad 10 de Tecnología Industrial II): **`docs/pdf-a-tema.md`** (regla Cursor: `.cursor/rules/pdf-a-tema.mdc`).
- Revisar un tema hecho por otro agente: **`docs/revision-tema.md`** (`scripts/review-tema.ts` y `scripts/review-visual.mjs`).

# EAXY — equipo de agentes y /swarm

- Subagentes y skills del proyecto viven en `.agents/` (`.agents/agents/verifier.md`, `.agents/skills/*/SKILL.md`).
- **Archivos compartidos protegidos** (los *workers* paralelos no deben editarlos a la vez sin coordinar; los actualiza el coordinador al integrar): `src/components/lesson/notebook/registry.ts`, `src/components/lesson/notebook/vistas/` (incluidas `vistas/curso/`), `src/components/lesson/anim/registry.tsx`, índices/seeds generados y `.env*`.
- **Definición de «hecho»**: tests unitarios afectados + `eslint` sobre archivos tocados + `tsc --noEmit` pasando, rutas relativas con línea base 1 en los reportes y salida real de los comandos (sin datos inventados).

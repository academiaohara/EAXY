---
name: cuaderno-libreta
description: Usar al crear o migrar lecciones de Matemáticas al formato libreta (src/components/lesson/notebook/), con figuras e interactivos en SVG técnico.
---

# Cuaderno en formato libreta (Matemáticas)

Guía de referencia completa: `docs/cuaderno-libreta.md`.

## Flujo de trabajo

1. Lee `docs/cuaderno-libreta.md` y respeta el orden de migración curso → tema (cerrando temas completos).
2. Crea cada lección en `src/components/lesson/notebook/<carpeta>/` con entre 4 y 6 hojas (`Notebook`, `PageHeading`, `Reveal`, `Formula`, `Note`, `WorkedSteps`, `DraggablePoint`, `useNotebookState`) y lógica pura de corrección exportada.
3. Dibuja las figuras nuevas en SVG técnico con líneas regulares, siguiendo `docs/lesson-illustrations.md`. Usa `pointerEvents="none"` en las capas visuales que puedan tapar un `DraggablePoint`. Conserva los rótulos manuscritos de la libreta.
4. Registra las claves en `LESSON_NOTEBOOKS` y los slugs en `NOTEBOOK_LESSONS` dentro de `src/components/lesson/notebook/registry.ts`, y añade los `dynamic(() => import(...))` en `src/components/lesson/notebook/vistas/<carpeta>.tsx` (School) o `vistas/uni-<asignatura>.tsx` (University); nunca en `NotebookTopicView.tsx`. Un curso de School que use una carpeta nueva para él necesita importarla en `vistas/curso/<curso>.tsx`; un curso sin libretas hasta ahora necesita además ese fichero y `src/app/aprender/curso/<curso>/tema/[moduleId]/leccion/[lessonSlug]/{page,layout}.tsx` (copiar otro; lo comprueba `src/tests/unit/data/rutas-school.test.ts`). Una asignatura de University nueva necesita además su vista y su carpeta `src/app/universidad/<slug>/` (copiar otra; lo comprueba `src/tests/unit/data/rutas-university.test.ts`).
5. Añade tests unitarios en `src/tests/unit/lesson/` comprobando resolución de slugs, validadores puros y que en las páginas de reto no existan campos `textbox`.
6. Actualiza la sección «Avance» en `docs/cuaderno-libreta.md`.
7. Verifica con `npx vitest run <tests>`, `npx eslint <archivos tocados>` y `npx tsc --noEmit`.

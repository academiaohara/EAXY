---
name: cuaderno-libreta
description: Usar al crear o migrar lecciones de Matemáticas al formato libreta (src/components/lesson/notebook/), incluyendo el uso de dibujos PNG estilo cuaderno con <Sketch>.
---

# Cuaderno en formato libreta (Matemáticas)

Guía de referencia completa: `docs/cuaderno-libreta.md`.

## Flujo de trabajo

1. Lee `docs/cuaderno-libreta.md` y respeta el orden de migración curso → tema (cerrando temas completos).
2. Crea cada lección en `src/components/lesson/notebook/<carpeta>/` con entre 4 y 6 hojas (`Notebook`, `PageHeading`, `Reveal`, `Formula`, `Note`, `WorkedSteps`, `DraggablePoint`, `useNotebookState`) y lógica pura de corrección exportada.
3. Cuando un objeto real aporte claridad y calidez visual, usa `<Sketch>` (`src/components/lesson/notebook/primitives.tsx`):
   - `fallback` vectorial obligatorio y `pointerEvents="none"` para no bloquear `DraggablePoint`.
   - Anota los PNG pendientes en `docs/animaciones-png/libreta-<tema>.md` siguiendo el estilo cuaderno de `docs/animaciones-png/README.md`.
4. Registra las claves en `LESSON_NOTEBOOKS` y los slugs en `NOTEBOOK_LESSONS` dentro de `src/components/lesson/notebook/registry.ts`, y añade los `dynamic(() => import(...))` en `src/components/lesson/notebook/NotebookTopicView.tsx`.
5. Añade tests unitarios en `src/tests/unit/lesson/` comprobando resolución de slugs, validadores puros y que en las páginas de reto no existan campos `textbox`.
6. Actualiza la sección «Avance» en `docs/cuaderno-libreta.md`.
7. Verifica con `npx vitest run <tests>`, `npx eslint <archivos tocados>` y `npx tsc --noEmit`.

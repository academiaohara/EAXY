---
name: pdf-a-tema
description: Usar al convertir un PDF de libro de texto (Física, Tecnología, etc.) en un tema completo de lecciones interactivas.
---

# Convertir un PDF de libro en un tema

Receta completa y ejemplo de referencia: `docs/pdf-a-tema.md` (modelo: unidad 10 en `src/data/lessons/tecnologia-industrial-2-bachillerato/10-sistemas-automaticos/`, `src/components/lesson/anim/scenes/industrial/control.tsx`, `src/components/lesson/slide/tools/ControlTools.tsx`).

## Pasos

1. Sigue paso a paso `docs/pdf-a-tema.md`: lectura completa del PDF copiado a `temp/tecnologia/...`, diseño de 10–15 lecciones con animaciones (`registry.tsx`) y herramientas interactivas (`SlideTool.tsx`, `types.ts`).
2. Actualiza currículo, índice (`npx tsx scripts/generate-lessons-index.ts`), seed (`npm run seed:generate`), tests y documentación.
3. Ejecuta verificación técnica, revisión visual y build antes de hacer commit en la rama indicada (sin PR salvo petición).

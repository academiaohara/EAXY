---
name: revision-tema
description: Usar al revisar un tema de lecciones, animaciones o herramientas creado por otro agente.
---

# Revisión de un tema nuevo

Guía completa y orden de comprobación: `docs/revision-tema.md`.

## Pasos

1. Revisa el alcance con `git log --stat origin/main..HEAD` o `git diff --stat main...HEAD` para confirmar el `<slug-curso>` y `<slug-tema>` sin cambios ajenos.
2. Ejecuta la coherencia automática:
   - `npx tsx scripts/generate-lessons-index.ts && npm run seed:generate && git status --short`
   - `npx tsx scripts/review-tema.ts <slug-curso> <slug-tema>`
3. Comprueba calidad técnica: `npx tsc --noEmit`, `npx eslint <ficheros nuevos o cambiados>`, `npx vitest run` y build si aplica.
4. Si existe PDF en `temp/`, contrasta fórmulas, valores numéricos, opciones de `predict`, variantes decimales en `correctAnswers`, tono para ESO/Bachillerato y ausencia de LaTeX en `Note`/`hint` de herramientas.
5. Revisa capturas visuales en navegador con `scripts/review-visual.mjs` (y verifica que cada herramienta nueva tiene tests en `src/tests/unit/lesson/`).

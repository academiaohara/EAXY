> **En retirada (25-11-2026).** Este cuaderno se sustituye por el formato libreta de `src/components/lesson/notebook/`. No se amplía; se borra cuando ninguna lección lo use. Ver `docs/cuaderno-libreta.md`.

# Cuaderno de Matemáticas: sistema de aprendizaje paso a paso

Sistema de aprendizaje propio para los cursos de **Matemáticas** (`matematicas-*`), diseñado con los mismos principios que la «mesa de dibujo» (`bench`) de Dibujo Técnico pero adaptado a procedimientos matemáticos:

- **Una sola disposición sin scroll** (`CuadernoShell`): hoja cuadriculada con tinta nativa a la izquierda (`1.65fr`) y explicación, consigna y controles a la derecha (`1fr`), con los botones `Anterior / Siguiente` y `Pausar / Repetir` siempre fijos abajo.
- **Tinta nativa real (sin `filter: invert`)**: la clase `.hoja-cuaderno` (`src/app/globals.css`) define una paleta nativa sobre papel marfil cuadriculado (`#fdfaf0`, tinta `#1b2433`, azul `#1d5bbf`, verde `#167a3f`, ámbar `#b45309`, rojo `#c53030`). Todas las animaciones de `src/components/lesson/anim/` usan variables CSS `--anim-*` en `palette.ts`, así que cambian automáticamente de pizarra oscura a tinta nativa dentro del cuaderno.
- **Solo para Matemáticas**: `CuadernoProvider` (`LessonContainer.tsx`) activa el cuaderno automáticamente cuando `courseSlug` empieza por `matematicas-` (con override manual `?cuaderno=0` / `?cuaderno=1`). Dibujo Técnico, Física y Tecnología mantienen sus formatos intactos.
- **Todos los ejercicios unificados**: `slide`, `predict`, `fill_in_blank`, `classify`, `fraction_pick`, `number_line_pick`, `divisibility_grid`, `fraction_work` y `math_work` viven sobre la misma hoja del cuaderno sin saltar a cajas oscuras.
- **Práctica guiada progresiva (3 niveles)**: al igual que `bench/ayuda-fallos.tsx` en Dibujo Técnico, en los ejercicios paso a paso (`math_work` y `fraction_work`):
  1. **1.er fallo**: pista específica que diagnostica el error cometido (signo al transponer, denominadores sumados, jerarquía, división al revés…).
  2. **2.º fallo (`FALLOS_GUIA = 2`)**: se enciende una **guía visual en ámbar directamente en la hoja**.
  3. **3.er fallo (`FALLOS_DESATASCO = 3`)**: aparece el botón **«Ver este paso»** para desatascar y continuar. Al completar todas las líneas, el ejercicio se da por superado (`correct: true`), indicando si alguna línea necesitó ayuda.

## Arquitectura de archivos

| Archivo | Papel |
|---|---|
| `src/components/lesson/cuaderno/context.tsx` | `CuadernoProvider`, `useCuaderno()`, `esCursoMatematicas()` |
| `src/components/lesson/cuaderno/CuadernoShell.tsx` | Marco común en 2 columnas sin scroll (análogo a `BenchShell`) |
| `src/components/lesson/cuaderno/ayuda-fallos.ts` | Contador de fallos y niveles progresivos (`useAyudaFallos`) |
| `src/components/lesson/cuaderno/LineaCuaderno.tsx` | Renderizado de líneas con LaTeX, fracciones apiladas y huecos editables |
| `src/components/lesson/cuaderno/CuadernoTrabajo.tsx` | Práctica guiada genérica (`type: "math_work"`) |
| `src/components/lesson/cuaderno/CuadernoAnim.tsx` | Explicación animada paso a paso (`{ kind: "cuaderno" }`) |
| `src/lib/lesson/cuaderno/motor.ts` | Lógica pura, normalización, validador y núcleo de `MathWorkSpec` |
| `src/lib/lesson/cuaderno/generadores.ts` | Generadores declarativos (`fraccion-producto-cociente`, `ecuacion-parentesis`, `ecuacion-cuadratica`, `regla-de-tres`, `sistema-lineal`) |
| `src/components/lesson/slide/SlidePizarra.tsx` | Diapositivas de teoría del cuaderno (sin CSS `zoom`) |
| `src/components/lesson/steps/HojaPractica.tsx` | Marco de ejercicios (`FillInBlank`, `Classify`, `FractionPick`, `NumberLinePick`, `DivisibilityGrid`) |
| `src/components/lesson/steps/PredictHoja.tsx` | Preguntas `predict` centradas estilo Brilliant (visual conceptual opcional arriba, cuadrícula 2×2 para opciones cortas, feedback inline inmediato y resolución desplegable opcional) |
| `src/lib/lesson/cuaderno/visuales.ts` y `src/components/lesson/cuaderno/VisualConceptual.tsx` | Motor transversal de visuales conceptuales (`balanza-digital`, `balanza-platos`, `recta-saltos`, `barra-proporcion`, `maquina-funcion`, `plano-coordenadas`, `angulo-visual`, `urna-probabilidad`, `imagen`) reutilizable en `predict`, `math_work` (actualizable por paso) y `slide` |
| `src/lib/lesson/fraction-puzzles.ts` y `src/components/lesson/visuals/FractionPuzzleFigure.tsx` | Puzles conceptuales de áreas desiguales y geométricas (`shape: "puzzle"`) con suma racional exacta + animación `fraccion-areas` |
| `src/components/lesson/slide/tools/FactorDenominadorTool.tsx` | Herramienta táctil sin sliders (`factor-denominador`): constructor de denominadores por fichas de factores primos con mini-retos de descubrimiento |
| `src/components/lesson/steps/InteractiveToolStep.tsx` | Integración de `SystemGraphTool` sobre `CuadernoShell` en Matemáticas |
| `src/components/lesson/steps/FractionWork.tsx` | Práctica de suma/resta de fracciones con denominador común libre |

## Motor declarativo `MathWorkSpec` (mismos datos → teoría y práctica)

Una única especificación `MathWorkSpec` sirve tanto para **explicar animadamente** (`visual: { kind: "cuaderno", spec }` en un `slide`) como para **practicar línea a línea** (`type: "math_work"`):

| `kind` | Procedimiento | Pasos y diagnósticos |
|---|---|---|
| `ecuacion-lineal` | $ax + b = cx + d$ | Transponer y reducir → despejar (entero o fracción irreducible). Detecta errores de signo y multiplicar en vez de dividir. |
| `ecuacion-parentesis` | $k(ax + b) = cx + d$ | Distributiva → agrupar → despejar. Detecta olvidar multiplicar `b` por `k` y errores de signo. |
| `ecuacion-cuadratica` | $ax^2 + bx + c = 0$ | Discriminante $\Delta = b^2 - 4ac$ → sustitución en la fórmula → soluciones $x_1, x_2$ (o solución doble). Detecta signos en $-4ac$, olvidar $-b$, usar $a$ en vez de $2a$ y no hacer $\sqrt{\Delta}$. |
| `sistema-lineal` | Sistema $2 \times 2$ | Reducción eliminando $x$ o $y$ → despejar primera incógnita → sustituir para hallar la segunda. |
| `operacion-combinada` | Jerarquía paso a paso | Reducción línea a línea con detectores propios de errores de jerarquía. |
| `fraccion-pasos` | $a/b \pm c/d$ | m.c.m. → equivalentes → operar numeradores (admite negativos) → simplificar. |
| `fraccion-producto-cociente` | $a/b \cdot c/d$ o $a/b : c/d$ | Invertir la segunda (en divisiones) → multiplicar en línea → simplificar hasta irreducible o entero. |
| `regla-de-tres` | Directa e inversa | Tabla de magnitudes en cabecera → producto en cruz (directa) o por filas (inversa) → despejar $x$. Detecta confundir directa con inversa. |
| `completar-fichas` | Fichas táctiles estilo Brilliant | Huecos clicables + bandeja de fichas (`fichas`) que el alumno toca para construir expresiones, generatrices o pasos sin teclear. |
| `procedimiento` | Libre | Cualquier secuencia personalizada con celdas `tex`, `text`, `frac`, `group` e `input` (con o sin `fichas`). |

## Convenciones visuales y tipográficas

- **Nunca usar el punto medio (`·`) como separador de listas o metadatos**: en matemáticas en español `·` significa estrictamente multiplicación. Usar comas (`,`), punto y coma (`;`), guion largo (`—`), barras (`|`) o pastillas separadas.
- **Alternativas activas a los sliders**: evitar herramientas pasivas de barras cuando el concepto admite interacción por fichas, pulsadores o mini-retos con verificación inmediata (p. ej. `factor-denominador` en teoría y `completar-fichas` en práctica).
- **Preguntas de opción múltiple centradas (`PredictHoja`)**: formato limpio estilo Brilliant (una sola tarjeta centrada de ancho `max-w-3xl`, cuadrícula 2×2 automática para respuestas cortas, feedback inline inmediato manteniendo las opciones visibles).

### 1. Ecuaciones de primer grado (`ecuacion-lineal`)

```ts
{
  id: "check",
  type: "math_work",
  title: "Resuelve paso a paso en la hoja",
  question: "Resuelve la ecuación $6x + 5 = 21 + 2x$ línea a línea.",
  spec: { kind: "ecuacion-lineal", a: 6, b: 5, c: 2, d: 21 },
  hint: "Agrupa las $x$ en un miembro y los números en el otro; después divide.",
  explanation: "$6x - 2x = 21 - 5 \\Rightarrow 4x = 16 \\Rightarrow x = 4$.",
  help: [/* 2-3 ramas */],
}
```

Genera automáticamente transposición, reducción y despeje (entero o fracción irreducible), con diagnóstico de errores de signo y división.

### 2. Operaciones combinadas (`operacion-combinada`)

```ts
spec: {
  kind: "operacion-combinada",
  inicio: "4 + 3 \\cdot (6 - 2)",
  pasos: [
    {
      titulo: "Paréntesis",
      antes: "4 + 3 \\cdot",
      resultado: "4",
      consigna: "Empieza por el **paréntesis**: calcula $6 - 2$.",
      anotacion: "primero el paréntesis",
      guia: "Calcula 6 − 2 = 4.",
    },
    {
      titulo: "Multiplicación",
      antes: "4 +",
      resultado: "12",
      consigna: "Antes de sumar, haz la **multiplicación** $3 \\cdot 4$.",
      anotacion: "producto antes que suma",
      guia: "Calcula 3 · 4 = 12.",
      errores: [{ valor: "7", pista: "¡Ojo con la jerarquía! No sumes $4 + 3$ antes de multiplicar." }],
    },
    {
      titulo: "Suma final",
      resultado: "16",
      consigna: "Por último, suma $4 + 12$.",
      guia: "4 + 12 = 16.",
    },
  ],
}
```

### 3. Fracciones paso a paso (`fraccion-pasos`) y procedimiento libre (`procedimiento`)

- `fraccion-pasos`: `{ kind: "fraccion-pasos", a, b, c, d, op }` (útil también para explicaciones animadas en teoría y fracciones con resultado negativo).
- `procedimiento`: permite definir cualquier procedimiento matemático a medida (potencias, polinomios, regla de tres, derivadas, integrales, sistemas…) con celdas `tex`, `text`, `frac` e `input`.

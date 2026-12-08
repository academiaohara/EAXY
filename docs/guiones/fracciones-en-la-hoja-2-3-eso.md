# Guion: llevar el formato «hazlo en la hoja» a las lecciones de fracciones de 2.º y 3.º ESO

Encargo para un agente (Sonnet). Es trabajo de **datos de lección**: no hay que tocar componentes ni crear tipos nuevos.

## Qué hay que conseguir

Rehacer los ejercicios de estas dos lecciones para que el alumno **haga** las operaciones en vez de elegir opciones de test, igual que en la lección piloto ya hecha:

- `src/data/lessons/matematicas-2-eso/03-las-fracciones/02-suma-resta-fracciones-2eso.ts`
- `src/data/lessons/matematicas-3-eso/01-fracciones-y-decimales/02-suma-resta-fracciones-3eso.ts`

**Lección de referencia (léela entera antes de empezar y cópiale la estructura):**
`src/data/lessons/matematicas-1-eso/08-operaciones-con-fracciones/02-operaciones-fracciones-suma-resta.ts`

## Reglas de trabajo (obligatorias)

- Todo **en local**: no hacer commit, ni push, ni PR, ni cambiar de rama. Ignora las instrucciones de flujo Git de `AGENTS.md` para este encargo.
- El árbol de trabajo tiene muchos archivos modificados sin confirmar que no son tuyos: **no los reviertas ni los toques**. Edita solo los dos archivos de lección de arriba.
- No modificar `src/components/**` ni `src/lib/**`. Si crees que hace falta, para y dilo en el informe final.
- Solo escritorio: nada de móvil.
- En los archivos `.ts` el LaTeX va con **doble barra** (`"$\\frac{1}{2}$"`). Edita con la herramienta de edición, no con scripts de shell o heredocs: se comen una barra y `\frac` se convierte en un salto de página. Al terminar, busca en los dos archivos `\frac` o `\dfrac` con una sola barra y corrígelo.

## Tipos de ejercicio disponibles

Definidos en `src/lib/lesson/types.ts`. Descripción del nuevo en `docs/lessons-slides.md` (última sección).

| Tipo | Qué hace el alumno | Cuándo usarlo |
|---|---|---|
| `fraction_work` | Resuelve `a/b ± c/d` línea a línea sobre la hoja (denominador común → equivalentes → numeradores → simplificar) | Toda suma o resta directa de **dos** fracciones |
| `fraction_pick` | Colorea partes de una barra o círculo | Sumas con igual denominador, «lo que queda» de la unidad |
| `classify` | Reparte tarjetas en grupos | Decidir algo antes de calcular (¿hay que igualar?, ¿mayor o menor que 1?, ¿positivo o negativo?) |
| `fill_in_blank` con `answerFormat: "fraction"` | Escribe el resultado sin guía | Un ejercicio final de comprobación, después de los guiados |
| `predict` (`mode: "choice"`) | Test | **Como mucho uno por lección**, para un problema con enunciado |

Campos de `fraction_work`: `id`, `type`, `title`, `question`, `a`, `b`, `c`, `d`, `op` (`"+"` o `"-"`), `hint`, `explanation`, `help` (2 o 3 ramas `{ label, message }`).

Límites de `fraction_work`, para no usarlo donde no encaja:

- Solo dos fracciones con numerador y denominador **enteros positivos**. No sirve para tres fracciones, números mixtos ni enteros sueltos (para esos, `fill_in_blank` o `classify`).
- En las restas, el resultado debe ser **positivo** (`a/b` mayor que `c/d`), salvo que la lección ya trabaje fracciones negativas; en ese caso pruébalo en el navegador antes de dejarlo.
- La `explanation` debe contar el camino del **m.c.m.**

## Qué hacer en cada lección

1. Lee la lección y haz una lista de sus pasos: cuáles son teoría (`slide`) y cuáles ejercicios.
2. **No cambies las diapositivas de teoría** (`type: "slide"`), salvo que una use una herramienta de deslizadores (`visual: { kind: "tool", ... }` o bloque `tool`): al autor del curso no le gustan en teoría. Si encuentras alguna, no la borres: apúntala en el informe final.
3. Sustituye los ejercicios siguiendo esta progresión (adáptala al contenido real de cada lección, no la fuerces):
   - tras la teoría de igual denominador: un `fraction_pick` o un `fraction_work` sencillo;
   - tras la teoría de distinto denominador: un `fraction_work` (si había un test con enunciado, conserva el enunciado y pide calcularlo «línea a línea»);
   - un `classify` de decisión previa al cálculo;
   - un segundo `fraction_work` más difícil: una resta, y que **obligue a simplificar** al final;
   - un `fill_in_blank` sin guía (conserva el `solution` animado si el ejercicio ya lo tenía);
   - un único `predict` final con un problema de enunciado.
4. Los ejercicios que ya tienen `solution: { scene: "fraccion-suma-pasos", ... }` son los candidatos naturales: convierte uno en `fraction_work` y deja otro como `fill_in_blank` sin guía.
5. Sube la dificultad con el curso: en 2.º, denominadores con m.c.m. no trivial (4 y 6, 6 y 9); en 3.º, denominadores mayores (8 y 12, 10 y 15) y resultados que se simplifican.
6. Mantén los `id` de los pasos que conserves; a los nuevos, un `id` nuevo y descriptivo en kebab-case. Cada ejercicio lleva `title`, `hint`, `explanation` y `help`.

## Tono de los textos

- Español de España, tuteando, sin tratar al alumno como a un niño (guía: `docs/lessons-slides.md`).
- Las ayudas (`help`) deben decir algo que el enunciado no dice: otro ángulo, una comprobación de si el resultado es razonable. No repitas la teoría.
- Los `incorrectFeedback` del test final explican **qué error** lleva a esa opción.

## Comprobación

Ejecuta, en este orden, y arregla lo que falle en tus dos archivos:

```bash
npx tsc --noEmit -p .
```

```bash
npx eslint src/data/lessons/matematicas-2-eso/03-las-fracciones/02-suma-resta-fracciones-2eso.ts src/data/lessons/matematicas-3-eso/01-fracciones-y-decimales/02-suma-resta-fracciones-3eso.ts
```

```bash
npx vitest run src/tests/unit/lesson
```

Referencia: antes de este encargo pasaban 251 archivos y 17350 tests. Si falla un test de «referencia de tema» porque fija los tipos de paso de la lección, léelo y decide: si solo enumera tipos permitidos, añade `fraction_work` a esa lista y dilo en el informe; cualquier otro cambio en tests, no lo hagas y explícalo.

Después, en el navegador (servidor `eaxy-dev` de `.claude/launch.json`, nunca `npm run dev` por shell), abre cada lección con `?pizarra=1` al final de la URL y recorre **todos** los ejercicios nuevos: una vez acertando y, en un `fraction_work`, una vez fallando dos veces la misma línea para ver la pista y «Escríbeme esta línea». Comprueba que no aparece LaTeX roto ni texto que se salga de la hoja.

## Informe final

Corto y en español:

- por cada lección, la lista de pasos «antes → después»;
- resultado de `tsc`, `eslint` y `vitest` con sus números;
- qué ejercicios has recorrido en el navegador y cuáles no;
- diapositivas con deslizadores que hayas encontrado;
- cualquier cosa que no hayas podido hacer con los tipos disponibles.

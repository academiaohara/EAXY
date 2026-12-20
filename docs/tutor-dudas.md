# Dudas del tutor en los ejercicios resueltos

En cada ejercicio resuelto de la libreta, el alumno puede preguntar **por qué** se hace un paso. Las dudas no las genera
ningún modelo: se escriben a mano, una vez, pensando como un alumno del curso. **Nunca se conecta una API de pago.**

- **En la pizarra:** al pasar el ratón por el enunciado, por un paso o por la solución aparece «¿qué nos piden?» o
  «¿por qué?» en morado. Al pulsarlo se ven las preguntas de esa parte; cada una se explica en una pizarra que se abre
  **por encima** del ejercicio, y al cerrarla se vuelve a él tal como estaba.
- **Illi** (la bola): abre un panel con todas las dudas del ejercicio, por paso, solo de lo que ya está escrito. Habla
  una vez, al aparecer la solución. En ejercicios sin dudas no aparece.
- **`/tutor`:** índice de todas las dudas escritas, con selector de ejercicio.

Código: `src/lib/tutor/doubts.ts` (tipos), `src/lib/tutor/dudas/` (contenido), `src/components/tutor/exercise-doubts.tsx`
(marca, índice y pizarra superpuesta), `doubt-explanation.tsx` (la explicación). Test: `src/tests/unit/tutor/tutor-doubts.test.tsx`.

## Dónde se escriben

- 1.º y 2.º Bach: un archivo por tema, `src/lib/tutor/dudas/e1b-<tema>.ts` o `e2b-<tema>.ts`, que exporta un array `DUDAS_E1B_<TEMA>` (o `DUDAS_E2B_<TEMA>`) con una
  entrada por ejercicio (Álgebra es la excepción: un archivo por ejercicio). Ya están dados de alta en `index.ts` y sus
  ejercicios en `EXERCISE_SETS` de `src/components/tutor/tutor-doubts.tsx`.
- illi university (Máquinas Eléctricas): un archivo por tema, `src/lib/tutor/dudas/uni-me1.ts` … `uni-me5.ts`
  (`setId` = `me1-ejercicios` … `me5-ejercicios`), ya dados de alta en `index.ts` y en `EXERCISE_SETS`. En estos
  ejercicios cada paso escribe primero la ecuación en símbolos y luego con números.
- Para otro curso: crear su archivo, añadirlo a `EXERCISE_DOUBTS` (`dudas/index.ts`) y su array de ejercicios a
  `EXERCISE_SETS`. Son archivos compartidos: si varias sesiones trabajan en paralelo, los toca solo quien coordina.
- Cada entrada: `id` único (`e1b-<tema>-<idea>`), `setId` = el `id` del `ExerciseNotebook`, `index` del ejercicio
  **desde 0**, `course`, y `sections`.

```ts
{
  id: "e1b-algebra-gauss",
  setId: "e1b-algebra",
  index: 3,
  course: "1.º de Bachillerato",
  sections: [
    { at: "enunciado", doubts: [/* … */] },
    { at: 1, doubts: [/* … */] }, // paso 1 de `steps`
    { at: "resultado", doubts: [/* … */] },
  ],
}
```

## Qué preguntas poner

Antes de escribir, **lee la resolución entera** (`steps`, `answer`, `statement` del ejercicio) y hazte alumno del curso
que la ve por primera vez. ¿Dónde te perderías?

- **Cada paso lleva al menos una duda** (lo exige el test); lo normal son 1–4. **Enunciado** y **resultado**: 1–2,
  cuando aporten (qué significa lo que piden, cómo comprobar la solución, qué cambiaría si…).
- Preguntas que haría un alumno real, en su voz: «¿De dónde sale el 3?», «¿Por qué se resta dos veces la primera?»,
  «¿Y si hubiera salido negativo?», «¿Cómo sé que…?». Nada de preguntas de profesor («Justifica…»).
- Tipos que funcionan: **de dónde sale** un número; **por qué** esa operación y no otra; **qué significa** un símbolo
  o palabra; **qué pasaría si** cambia un dato; **cómo comprobarlo**; **otra forma** de hacerlo.
- Sin repetir: si dos pasos comparten duda, va en el primero donde aparece.
- `id` de cada duda: único en todo el proyecto, con el tema delante (`gauss-como-z-3`).

## Cómo se escribe la explicación

Mismo estilo que los ejercicios resueltos (todo a mano, Caveat, fondo blanco):

- **`steps[].say`** (negro): qué hacemos, **en primera persona del plural** («Sustituimos…», «Vemos que…», «Nos
  queda…»). El test lo comprueba (verbo en -amos/-emos/-imos, o «nos»). Frases cortas, sin tratar al alumno como niño.
- **`steps[].tex`** (azul): la cuenta de ese paso en LaTeX, con `String.raw`. Una idea por paso; 2–5 pasos por duda.
- **`steps[].note`** (morado, tras ⓘ): información extra que no hace falta para seguir. `"texto"` o `{ q, a }`. Poca.
- **`result`** (verde): la respuesta a la pregunta en una frase, y si cabe la expresión final en `tex`.
- Coma decimal y notación como en `notebook/format.ts`. Comprueba **cada cuenta**: los números tienen que cuadrar con
  los del ejercicio.

## Símbolos

Todo lo que salga en un `tex` tiene que existir en Caveat o tener versión manuscrita en
`src/components/lesson/notebook/ejercicios/hand-math.tsx`; el test lo comprueba. Hoy **no** hay llave de sistemas
(`\begin{cases}`): usa `\begin{aligned} … \end{aligned}` o pon las ecuaciones en línea con `\qquad`. En `say` (texto
plano) evita ≤, ≥, ≠, √, ∪: escríbelos con palabras.

## Comprobar

```powershell
npx vitest run src/tests/unit/tutor
```

Y abre el ejercicio en `/aprender/curso/<curso>/tema/<tema>/ejercicios/<n>`: «Ver todo», pasa el ratón por cada paso y
abre alguna duda.

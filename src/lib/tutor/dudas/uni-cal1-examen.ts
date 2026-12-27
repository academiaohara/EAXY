import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de los problemas de examen y de la hoja del cuaderno `cal1-ejercicios` (Tema 1;
 * `ejercicios/uni-calc/FuncionesExamen.tsx`). Van detrás de los 17 ejercicios propios, así que el `index` empieza en
 * 17. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";
/** Los ejercicios propios del cuaderno van delante. */
const BASE = 17;

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `cal1x-${id}`,
  question,
  steps,
  result: { say: result },
});

/** Un ejercicio con una duda en cada paso, en orden (la primera va al paso 1). */
const ejercicio = (local: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `cal1x-${slug}`,
  setId: "cal1-ejercicios",
  index: BASE + local,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_CAL1_EXAMEN: ExerciseDoubts[] = [
  // ── Números, funciones e inversas ──────────────────────────────────────
  ejercicio(0, "conjunto", [
    duda("cj-hueco", "¿Cómo vemos que hay hueco entre dos puntos de B?", [
      paso("Restamos dos consecutivos.", r`\frac{1}{n} - \frac{1}{n + 1} = \frac{1}{n(n + 1)}`),
      paso("Comprobamos que la resta es positiva.", r`n(n + 1) > 0`),
    ], "Se acercan entre sí, pero nunca se tocan."),
    duda("cj-interior", "¿Por qué un entorno de 1/2 se sale de B?", [
      paso("Tomamos un entorno de 1/2 de radio δ pequeño.", r`\left(\tfrac{1}{2} - \delta;\ \tfrac{1}{2} + \delta\right)`),
      paso("Elegimos dentro un número que no es de la forma 1/n.", r`\tfrac{1}{2} + \tfrac{\delta}{2} \notin B`),
    ], "Para ser interior, todo el entorno tendría que estar dentro de B."),
    duda("cj-aislado", "¿Por qué 1/2 no es de acumulación?", [
      paso("Tomamos un radio menor que la distancia a su vecino 1/3.", r`\delta = \tfrac{1}{6}`),
      paso("Comprobamos que en ese entorno solo está el propio 1/2.", r`\left(\tfrac{1}{3};\ \tfrac{2}{3}\right) \cap B = \left\{\tfrac{1}{2}\right\}`),
    ], "Es un punto aislado, y lo mismo pasa con cada 1/n."),
    duda("cj-frontera", "¿Por qué cada 1/n es frontera?", [
      paso("Miramos un entorno de 1/n: contiene a 1/n, que es de B.", r`\tfrac{1}{n} \in B`),
      paso("Vemos que también tiene puntos que no son de B.", r`\tfrac{1}{n} + \tfrac{\delta}{2} \notin B`),
    ], "Frontera es tocar a la vez B y lo de fuera."),
  ]),
  ejercicio(1, "induccion-cuadrados", [
    duda("ic-base", "¿Por qué empezamos por n = 1?", [
      paso("Recordamos que la inducción tiene dos partes: el primer caso y el paso de n a n + 1.", r`P(1),\ P(n) \Rightarrow P(n + 1)`),
      paso("Comprobamos el primero, que arranca la cadena.", r`1 = 1`),
    ], "Con el caso base y el paso, la fórmula vale para 1, 2, 3…"),
    duda("ic-hipotesis", "¿No estamos suponiendo lo que queremos probar?", [
      paso("Suponemos la fórmula solo para un n concreto.", r`P(n)`),
      paso("Con eso demostramos el siguiente, que es lo que nos falta.", r`P(n) \Rightarrow P(n + 1)`),
    ], "La cadena empieza en n = 1 y cada eslabón empuja al siguiente."),
    duda("ic-factor", "¿Cómo sacamos n + 1 factor común?", [
      paso("Escribimos (n + 1)² con denominador 6.", r`(n + 1)^2 = \frac{6(n + 1)^2}{6}`),
      paso("Sacamos n + 1 de los dos sumandos.", r`\frac{(n + 1)\left[n(2n + 1) + 6(n + 1)\right]}{6}`),
    ], "Queda un corchete que factorizar."),
    duda("ic-factorizar", "¿Cómo factorizamos 2n² + 7n + 6?", [
      paso("Buscamos sus raíces con la fórmula de segundo grado.", r`n = \frac{-7 \pm \sqrt{49 - 48}}{4} = -2,\ -\tfrac{3}{2}`),
      paso("Escribimos el producto con el coeficiente 2.", r`2(n + 2)\left(n + \tfrac{3}{2}\right) = (n + 2)(2n + 3)`),
    ], "Es la fórmula con n + 1 en lugar de n."),
  ]),
  ejercicio(2, "dominio-imagen", [
    duda("di-cero", "¿Por qué |x| − x vale 0 si x es positivo?", [
      paso("Usamos que el valor absoluto de un positivo es él mismo.", r`x \ge 0 \Rightarrow |x| = x`),
      paso("Restamos x.", r`x - x = 0`),
    ], "Y una raíz de 0 en el denominador no se puede."),
    duda("di-positivo", "¿Por qué hace falta radicando positivo?", [
      paso("Vemos que la raíz está en el denominador.", r`\frac{1}{\sqrt{0}} = \frac{1}{0}`),
      paso("Pedimos que exista y no se anule.", r`-2x > 0 \iff x < 0`),
    ], "Solo valen los negativos."),
    duda("di-imagen", "¿Cómo vemos que toma todos los positivos?", [
      paso("Despejamos x para un valor y positivo.", r`\frac{1}{\sqrt{-2x}} = y \Rightarrow x = -\frac{1}{2y^2}`),
      paso("Comprobamos que ese x es negativo.", r`-\frac{1}{2y^2} < 0`),
    ], "Cada y positivo tiene su x en el dominio."),
    duda("di-discriminante", "¿Por qué miramos el discriminante?", [
      paso("Fijamos un valor y buscamos un x que lo dé.", r`y\,x^2 - x + y = 0`),
      paso("Necesitamos que la ecuación tenga solución real.", r`\Delta = 1 - 4y^2 \ge 0`),
    ], "Los y que lo cumplen forman la imagen."),
    duda("di-extremo", "¿Dónde alcanza g el valor 1/2?", [
      paso("Sustituimos y = 1/2 en la ecuación.", r`\tfrac{1}{2}x^2 - x + \tfrac{1}{2} = 0`),
      paso("Resolvemos: tiene una raíz doble.", r`(x - 1)^2 = 0 \Rightarrow x = 1`),
    ], "Del mismo modo, −1/2 se alcanza en x = −1."),
  ]),
  // ── Límites ────────────────────────────────────────────────────────────
  ejercicio(3, "laterales-raiz", [
    duda("lr-doble", "¿De dónde sale 1 − cos 2x = 2 sen² x?", [
      paso("Escribimos el coseno del ángulo doble.", r`\cos 2x = 1 - 2\operatorname{sen}^2 x`),
      paso("Despejamos.", r`1 - \cos 2x = 2\operatorname{sen}^2 x`),
    ], "Es la fórmula del ángulo doble."),
    duda("lr-absoluto", "¿Por qué la raíz de un cuadrado es el valor absoluto?", [
      paso("Probamos con un número negativo.", r`\sqrt{(-3)^2} = \sqrt{9} = 3`),
      paso("Vemos que sale positivo: es su valor absoluto.", r`\sqrt{a^2} = |a|`),
    ], "La raíz siempre da un número no negativo."),
    duda("lr-signo", "¿Por qué cambia el signo según el lado?", [
      paso("Miramos el seno a la izquierda de 0.", r`x < 0 \Rightarrow |\operatorname{sen} x| = -\operatorname{sen} x`),
      paso("Usamos el límite de sen x entre x.", r`\frac{\operatorname{sen} x}{x} \to 1`),
    ], "Los laterales son distintos: no hay límite."),
  ]),
  ejercicio(4, "logaritmo-coseno", [
    duda("lc-indeterminado", "¿Qué significa 0/0?", [
      paso("Vemos que arriba y abajo tienden a 0.", r`\ln \cos x \to 0,\quad \sqrt[4]{1 + x^2} - 1 \to 0`),
      paso("Necesitamos ver cuál va más deprisa.", r`\frac{0}{0}`),
    ], "Es una indeterminación: hay que trabajar el cociente."),
    duda("lc-logaritmo", "¿Por qué ln(1 + u) equivale a u?", [
      paso("Tomamos u = cos x − 1, que tiende a 0.", r`u \to 0`),
      paso("Usamos la equivalencia del logaritmo.", r`\ln(1 + u) \sim u`),
    ], "Después cambiamos cos x − 1 por −x²/2."),
    duda("lc-raiz", "¿Por qué la raíz cuarta menos 1 equivale a x²/4?", [
      paso("Escribimos la raíz como potencia.", r`\sqrt[4]{1 + x^2} = (1 + x^2)^{1/4}`),
      paso("Aplicamos la equivalencia con k = 1/4.", r`(1 + x^2)^{1/4} - 1 \sim \tfrac{1}{4}x^2`),
    ], "Vale para cualquier exponente k."),
    duda("lc-dividir", "¿Cómo se divide −x²/2 entre x²/4?", [
      paso("Multiplicamos por el inverso.", r`-\frac{x^2}{2} \cdot \frac{4}{x^2}`),
      paso("Simplificamos x².", r`-\frac{4}{2} = -2`),
    ], "Las x² se van."),
  ]),
  ejercicio(5, "cuatro-infinitesimos", [
    duda("ci-seno", "¿Podemos cambiar el seno de la raíz cúbica por la raíz?", [
      paso("Comprobamos que el argumento tiende a 0.", r`\sqrt[3]{x} \to 0`),
      paso("Usamos la equivalencia del seno con u igual a la raíz cúbica.", r`\operatorname{sen} u \sim u`),
    ], "Las equivalencias valen con cualquier u que tienda a 0."),
    duda("ci-arcotangente", "¿Por qué el arcotangente equivale a su argumento?", [
      paso("Tomamos u = √x, que tiende a 0.", r`u \to 0`),
      paso("Usamos arctg u ~ u y elevamos al cuadrado.", r`(\operatorname{arctg} u)^2 \sim u^2 = x`),
    ], "Los cuadrados de equivalentes también son equivalentes."),
    duda("ci-derecha", "¿Por qué el límite es solo por la derecha?", [
      paso("Miramos el dominio: hay una raíz cuadrada de x.", r`\sqrt{x}\ \text{pide}\ x \ge 0`),
      paso("Nos acercamos a 0 solo desde los positivos.", r`x \to 0^+`),
    ], "Por la izquierda la función no existe."),
  ]),
  ejercicio(6, "resta-raices", [
    duda("rr-indeterminado", "¿Por qué infinito menos infinito no es 0?", [
      paso("Probamos con dos ejemplos.", r`(x + 1) - x \to 1,\quad 2x - x \to +\infty`),
      paso("Vemos que sale algo distinto en cada caso.", r`\infty - \infty`),
    ], "Es una indeterminación."),
    duda("rr-conjugado", "¿Para qué sirve el conjugado?", [
      paso("Usamos suma por diferencia.", r`(a - b)(a + b) = a^2 - b^2`),
      paso("Así quitamos las raíces de arriba.", r`a^2 - b^2 = 3x + 2`),
    ], "Las raíces pasan abajo sumando: ya no hay resta."),
    duda("rr-dividir", "¿Cómo dividimos una raíz entre x?", [
      paso("Metemos x dentro de la raíz como x², que vale porque x es positivo.", r`\frac{\sqrt{x^2 + x + 1}}{x} = \sqrt{\frac{x^2 + x + 1}{x^2}}`),
      paso("Simplificamos.", r`\sqrt{1 + \frac{1}{x} + \frac{1}{x^2}} \to 1`),
    ], "Cada raíz tiende a 1."),
  ]),
  ejercicio(7, "asintota-raiz", [
    duda("ar-pendiente", "¿Por qué a es el límite de la raíz entre x?", [
      paso("Dividimos toda la expresión entre x.", r`\frac{\sqrt{x^2 - x - 1}}{x} - a - \frac{b}{x} \to 0`),
      paso("Vemos que b/x tiende a 0 y despejamos a.", r`a = \lim_{x \to +\infty} \frac{\sqrt{x^2 - x - 1}}{x}`),
    ], "Es la pendiente de la asíntota oblicua."),
    duda("ar-ordenada", "¿Por qué b es ese límite?", [
      paso("Sustituimos a = 1.", r`\sqrt{x^2 - x - 1} - x - b \to 0`),
      paso("Despejamos b.", r`b = \lim_{x \to +\infty} \left(\sqrt{x^2 - x - 1} - x\right)`),
    ], "Es la ordenada en el origen de la asíntota."),
    duda("ar-mitad", "¿Cómo sale −1/2?", [
      paso("Multiplicamos por el conjugado.", r`\frac{(x^2 - x - 1) - x^2}{\sqrt{x^2 - x - 1} + x}`),
      paso("Dividimos entre x: arriba queda −1 y abajo 2.", r`\frac{-1 - \frac{1}{x}}{\sqrt{1 - \frac{1}{x} - \frac{1}{x^2}} + 1} \to -\frac{1}{2}`),
    ], "La asíntota es y = x − 1/2."),
  ]),
  ejercicio(8, "seno-hiperbolico", [
    duda("sh-acotado", "¿Por qué sen x entre x tiende a 0 en el infinito?", [
      paso("Acotamos el seno.", r`\left|\frac{\operatorname{sen} x}{x}\right| \le \frac{1}{|x|}`),
      paso("Vemos que 1/|x| tiende a 0.", r`\frac{1}{|x|} \to 0`),
    ], "Cerca de 0 tendería a 1; en el infinito, a 0."),
    duda("sh-taylor", "¿Por qué no bastan los infinitésimos equivalentes?", [
      paso("Cambiamos cos x y cosh x por su primer término.", r`\cos x \sim 1,\quad \cosh x \sim 1`),
      paso("Vemos que al restar sale 0: necesitamos el término siguiente.", r`1 - 1 = 0`),
    ], "En las restas, los equivalentes pueden cancelarse: por eso usamos Taylor."),
    duda("sh-senh", "¿De dónde sale el desarrollo de senh x?", [
      paso("Recordamos que tiene los mismos términos que el seno, todos con signo más.", r`\operatorname{senh} x = x + \frac{x^3}{6} + \cdots`),
      paso("Restamos el del seno.", r`\left(x - \tfrac{x^3}{6}\right) - \left(x + \tfrac{x^3}{6}\right) = -\tfrac{x^3}{3}`),
    ], "Con cosh pasa lo mismo respecto del coseno."),
    duda("sh-laterales", "¿Por qué los laterales son distintos?", [
      paso("Miramos 3/x a la derecha de 0.", r`x \to 0^+:\ \frac{3}{x} \to +\infty`),
      paso("Miramos 3/x a la izquierda.", r`x \to 0^-:\ \frac{3}{x} \to -\infty`),
    ], "Sin coincidir, no hay límite."),
  ]),
  ejercicio(9, "oscila-cubo", [
    duda("oc-oscila", "¿Por qué no cambiamos sen(1/x) por 1/x?", [
      paso("Comprobamos el argumento: 1/x no tiende a 0.", r`\frac{1}{x} \to \infty`),
      paso("Recordamos que la equivalencia pide un argumento que tienda a 0.", r`\operatorname{sen} u \sim u\ \text{si}\ u \to 0`),
    ], "Aquí el seno solo oscila entre −1 y 1."),
    duda("oc-acotado", "¿Por qué un infinitésimo por algo acotado tiende a 0?", [
      paso("Acotamos el producto.", r`\left|x \operatorname{sen}\tfrac{1}{x}\right| \le |x| \cdot 1`),
      paso("Usamos la regla del sándwich.", r`-|x| \le x \operatorname{sen}\tfrac{1}{x} \le |x|`),
    ], "Las dos cotas tienden a 0."),
    duda("oc-factor", "¿Por qué sacamos el seno factor común?", [
      paso("Buscamos productos, que es donde valen los equivalentes.", r`\operatorname{sen} x\,(\cos x - 1)`),
      paso("Así cambiamos cada factor por separado.", r`x \cdot \left(-\tfrac{x^2}{2}\right)`),
    ], "En una resta no se pueden cambiar los sumandos por equivalentes."),
    duda("oc-coseno", "¿Por qué el coseno de abajo se queda en 1?", [
      paso("Comprobamos que no tiende a 0.", r`\cos x \to 1`),
      paso("Pasamos al límite directamente.", r`x^3 \cos x \sim x^3`),
    ], "Solo se cambian los infinitésimos."),
  ]),
  ejercicio(10, "taylor-cuarto", [
    duda("tc-tangente", "¿Por qué tg⁴ x equivale a x⁴?", [
      paso("Usamos la equivalencia de la tangente.", r`\operatorname{tg} x \sim x`),
      paso("Elevamos a 4.", r`\operatorname{tg}^4 x \sim x^4`),
    ], "Arriba nos hace falta llegar hasta x⁴."),
    duda("tc-raiz", "¿De dónde sale el desarrollo de la raíz?", [
      paso("Usamos el binomio con exponente 1/2.", r`(1 + u)^{1/2} = 1 + \frac{u}{2} - \frac{u^2}{8} + \cdots`),
      paso("Sustituimos u = x².", r`1 + \frac{x^2}{2} - \frac{x^4}{8}`),
    ], "El −1/8 sale de (1/2)(−1/2)/2."),
    duda("tc-producto", "¿Cómo multiplicamos los dos desarrollos?", [
      paso("Sumamos los productos que dan x⁴.", r`-\tfrac{x^4}{8} + \tfrac{x^2}{2} \cdot \left(-\tfrac{x^2}{2}\right) + \tfrac{x^4}{24}`),
      paso("Pasamos a denominador 24.", r`\frac{-3 - 6 + 1}{24} = -\frac{1}{3}`),
    ], "Los términos en x² se anulan: x²/2 − x²/2."),
    duda("tc-signo", "¿Por qué el resultado sale positivo?", [
      paso("Restamos el producto de 1.", r`1 - \left(1 - \tfrac{x^4}{3}\right) = \tfrac{x^4}{3}`),
      paso("Dividimos entre x⁴.", r`\frac{x^4/3}{x^4} = \frac{1}{3}`),
    ], "El menos del producto se vuelve más."),
  ]),
  ejercicio(11, "asintota-e6", [
    duda("e6-tipo", "¿Por qué es 1 elevado a infinito?", [
      paso("Calculamos el límite de la base.", r`\frac{x + 4}{x + 2} \to 1`),
      paso("Calculamos el del exponente, con a distinto de 0.", r`ax \to \pm\infty`),
    ], "Con a = 0 la función vale 1 y no puede tener la asíntota e⁶."),
    duda("e6-formula", "¿De dónde sale la fórmula con e?", [
      paso("Escribimos la potencia con exponencial y logaritmo.", r`f^{g} = e^{g \ln f}`),
      paso("Usamos ln f ~ f − 1, porque f tiende a 1.", r`g \ln f \sim g\,(f - 1)`),
    ], "Por eso basta el límite de g(f − 1)."),
    duda("e6-2a", "¿Cómo sale 2a?", [
      paso("Multiplicamos.", r`\frac{2ax}{x + 2}`),
      paso("Dividimos entre x arriba y abajo.", r`\frac{2a}{1 + 2/x} \to 2a`),
    ], "El límite de f es e elevado a 2a."),
    duda("e6-negativo", "¿Y si a fuera negativo?", [
      paso("Probamos a = −3: el exponente sería −6.", r`e^{-6}`),
      paso("Comparamos con lo que nos piden.", r`e^{-6} \ne e^{6}`),
    ], "Solo a = 3 da la asíntota y = e⁶."),
  ]),
  // ── Continuidad y Bolzano ──────────────────────────────────────────────
  ejercicio(12, "parametros-tangente", [
    duda("pt-desarrollo", "¿Por qué desarrollamos el logaritmo en vez de usar un equivalente?", [
      paso("Cambiamos ln(1 + x) por x.", r`x - x = 0`),
      paso("Vemos que se pierde todo: nos hace falta el término siguiente.", r`\ln(1 + x) = x - \frac{x^2}{2} + \cdots`),
    ], "En las restas hay que ir un término más allá."),
    duda("pt-derecha", "¿Cómo simplificamos?", [
      paso("Dividimos arriba y abajo entre x².", r`\frac{-x^2/2}{x^2} = -\frac{1}{2}`),
      paso("Comprobamos que no queda ninguna x.", r`-\tfrac{1}{2}`),
    ], "Es el límite por la derecha."),
    duda("pt-coseno", "¿Por qué cos ax − 1 equivale a −a²x²/2?", [
      paso("Tomamos u = ax, que tiende a 0.", r`u = ax`),
      paso("Usamos la equivalencia del coseno con el signo cambiado.", r`\cos u - 1 \sim -\frac{u^2}{2} = -\frac{a^2x^2}{2}`),
    ], "Si a = 0, el denominador valdría 0 siempre."),
    duda("pt-izquierda", "¿Por qué sale −2/a²?", [
      paso("Dividimos x² entre −a²x²/2.", r`x^2 \cdot \frac{-2}{a^2x^2}`),
      paso("Simplificamos x².", r`-\frac{2}{a^2}`),
    ], "Depende de a: con ella ajustamos este lateral."),
    duda("pt-dos", "¿Por qué salen dos valores de a?", [
      paso("Despejamos a².", r`a^2 = 4`),
      paso("Sacamos la raíz con los dos signos.", r`a = \pm 2`),
    ], "a aparece al cuadrado: el signo no importa."),
  ]),
  ejercicio(13, "parametros-exponencial", [
    duda("pe-raiz", "¿Por qué √(1 + x²) − 1 equivale a x²/2?", [
      paso("Usamos la equivalencia de la potencia con k = 1/2.", r`(1 + x^2)^{1/2} - 1 \sim \tfrac{1}{2}x^2`),
      paso("Comprobamos que u = x² tiende a 0.", r`u = x^2 \to 0`),
    ], "Igual que con la raíz cuarta, con otro exponente."),
    duda("pe-izquierda", "¿Por qué el lateral izquierdo no depende de a?", [
      paso("Miramos la fórmula de la izquierda.", r`\frac{\sqrt{1 + x^2} - 1}{1 - \cos x}`),
      paso("Vemos que no aparece a.", r`\lim_{x \to 0^-} f(x) = 1`),
    ], "Este lado fija el valor 1."),
    duda("pe-seno", "¿Por qué el seno no tiene término en x²?", [
      paso("Recordamos que es impar: solo tiene potencias impares.", r`\operatorname{sen} u = u - \frac{u^3}{6} + \cdots`),
      paso("Tomamos u = ax.", r`\operatorname{sen} ax = ax - \frac{a^3x^3}{6} + \cdots`),
    ], "Al restar, solo sobrevive el x² de la exponencial."),
    duda("pe-resta", "¿Qué se cancela al restar?", [
      paso("Restamos término a término.", r`\left(1 + ax + \tfrac{a^2x^2}{2}\right) - ax - 1`),
      paso("Nos queda solo el término en x².", r`\tfrac{a^2x^2}{2}`),
    ], "Por eso hacía falta desarrollar hasta x²."),
    duda("pe-k", "¿Por qué k vale 1?", [
      paso("Pedimos que f(0) sea el límite.", r`k = \lim_{x \to 0} f(x)`),
      paso("Usamos el lateral izquierdo, que no depende de a.", r`k = 1`),
    ], "Y el derecho tiene que valer lo mismo: 2/a² = 1."),
  ]),
  ejercicio(14, "suma-logaritmos", [
    duda("sl-continua", "¿Por qué fuera de 0 ya es continua?", [
      paso("Comprobamos que los logaritmos existen en (−1; 1).", r`1 + x > 0,\quad 1 - x > 0`),
      paso("Vemos que el denominador solo se anula en 0.", r`x^2 = 0 \iff x = 0`),
    ], "Un cociente de continuas con denominador no nulo es continuo."),
    duda("sl-juntar", "¿Cómo se juntan los logaritmos?", [
      paso("Usamos que la suma de logaritmos es el logaritmo del producto.", r`\ln a + \ln b = \ln(ab)`),
      paso("Multiplicamos suma por diferencia.", r`(1 + x)(1 - x) = 1 - x^2`),
    ], "Luego ln(1 + u) ~ u con u = −x²."),
    duda("sl-b", "¿Por qué b tiene que ser el límite?", [
      paso("Escribimos la condición de continuidad en 0.", r`\lim_{x \to 0} g(x) = g(0)`),
      paso("Sustituimos.", r`-1 = b`),
    ], "Así se rellena el hueco de la gráfica."),
  ]),
  ejercicio(15, "polinomio-menos-dos", [
    duda("pm-independiente", "¿Por qué el término independiente es P(0)?", [
      paso("Sustituimos x = 0: se van todos los términos con x.", r`P(0) = a_0`),
      paso("Ponemos el dato.", r`a_0 = -5`),
    ], "Es el corte con el eje vertical."),
    duda("pm-entre", "¿Por qué miramos si −2 está entre los dos?", [
      paso("Recordamos que una función continua no salta valores.", r`f(a) < k < f(b)`),
      paso("Comprobamos que −2 cumple eso.", r`-5 < -2 < 7`),
    ], "Si −2 quedara fuera, el teorema no diría nada."),
    duda("pm-bolzano", "¿Cómo se usa Bolzano aquí?", [
      paso("Definimos una función nueva sumando 2.", r`Q(x) = P(x) + 2`),
      paso("Comprobamos que cambia de signo.", r`Q(0) = -3,\quad Q(3) = 9`),
    ], "Una raíz de Q es un punto donde P vale −2."),
  ]),
  ejercicio(16, "impar-unica", [
    duda("iu-potencia", "¿Por qué (−1)ⁿ = −1?", [
      paso("Escribimos n impar como 2m + 1.", r`(-1)^{2m + 1} = (-1)^{2m} \cdot (-1)`),
      paso("Usamos que una potencia par de −1 vale 1.", r`1 \cdot (-1) = -1`),
    ], "Con n par saldría 1 y no habría cambio de signo."),
    duda("iu-bolzano", "¿Por qué podemos usar Bolzano?", [
      paso("Comprobamos que f es continua: es un polinomio.", r`f\ \text{continua en}\ [-1;\,0]`),
      paso("Vemos el cambio de signo.", r`f(-1) = -1 < 0 < 1 = f(0)`),
    ], "Entonces hay un c con f(c) = 0."),
    duda("iu-unica", "¿Por qué ser creciente impide otra raíz?", [
      paso("Suponemos dos raíces a < b y aplicamos Rolle.", r`f(a) = f(b) = 0 \Rightarrow f'(c) = 0`),
      paso("Comprobamos que la derivada nunca se anula.", r`f'(c) \ge 1`),
    ], "Es una contradicción: la raíz es única."),
  ]),
  // ── Derivabilidad y teoremas del valor medio ───────────────────────────
  ejercicio(17, "angulo-tangentes", [
    duda("at-definicion", "¿Por qué usamos la definición y no la regla de la cadena?", [
      paso("Derivamos con la regla de la cadena.", r`f'(x) = \frac{x\,e^{-x^2}}{\sqrt{1 - e^{-x^2}}}`),
      paso("Sustituimos x = 0 y sale 0/0.", r`\frac{0}{\sqrt{0}}`),
    ], "En 0 la raíz vale 0 y la fórmula no sirve."),
    duda("at-equivalente", "¿Por qué 1 − e elevado a −u equivale a u?", [
      paso("Usamos la equivalencia de la exponencial con v = −u.", r`e^{-u} - 1 \sim -u`),
      paso("Cambiamos el signo de los dos lados.", r`1 - e^{-u} \sim u`),
    ], "Con u = h²."),
    duda("at-absoluto", "¿Por qué |h| es −h a la izquierda?", [
      paso("Tomamos h negativo.", r`h < 0`),
      paso("Usamos la definición de valor absoluto.", r`|h| = -h`),
    ], "Por eso las pendientes salen con signos opuestos."),
    duda("at-angulo", "¿Cómo pasamos de pendiente a ángulo?", [
      paso("Usamos que la pendiente es la tangente del ángulo.", r`m = \operatorname{tg}\alpha`),
      paso("Calculamos los dos ángulos.", r`\operatorname{tg}\alpha = 1 \Rightarrow 45^\circ;\quad \operatorname{tg}\alpha = -1 \Rightarrow -45^\circ`),
    ], "La diferencia es 90°."),
  ]),
  ejercicio(18, "arcocoseno", [
    duda("ac-par", "¿Por qué con x en [−π; 0] el resultado es −x?", [
      paso("Usamos que el coseno es par.", r`\cos(-x) = \cos x`),
      paso("Comprobamos que −x está en [0; π].", r`x \in [-\pi;\,0] \Rightarrow -x \in [0;\,\pi]`),
    ], "El arcocoseno devuelve ese ángulo, −x."),
    duda("ac-forma", "¿Qué forma tiene la gráfica?", [
      paso("Juntamos los dos trozos.", r`f(x) = x\ (x \ge 0),\quad f(x) = -x\ (x < 0)`),
      paso("Reconocemos la función.", r`f(x) = |x|`),
    ], "Una V con el vértice en el origen."),
    duda("ac-laterales", "¿Cómo calculamos las derivadas laterales?", [
      paso("Derivamos cada trozo.", r`(x)' = 1,\quad (-x)' = -1`),
      paso("Comparamos.", r`1 \ne -1`),
    ], "Hay un pico: es continua pero no derivable."),
  ]),
  ejercicio(19, "desigualdades-log", [
    duda("dl-hipotesis", "¿Por qué podemos aplicar el teorema del valor medio?", [
      paso("Comprobamos que ln(1 + t) es continua en [0; x].", r`1 + t > 0`),
      paso("Comprobamos que es derivable en (0; x).", r`(\ln(1 + t))' = \frac{1}{1 + t}`),
    ], "Entonces la pendiente de la secante es la derivada en algún c."),
    duda("dl-estricta", "¿Por qué las desigualdades son estrictas?", [
      paso("Usamos que c está estrictamente entre 0 y x.", r`0 < c < x`),
      paso("Sumamos 1 y tomamos inversos.", r`1 < 1 + c < 1 + x`),
    ], "Al tomar inversos el orden se da la vuelta."),
    duda("dl-cociente", "¿De dónde sale el cociente ln(1 + x)/x?", [
      paso("Restamos ln 1, que vale 0.", r`\ln(1 + x) - \ln 1 = \ln(1 + x)`),
      paso("Dividimos entre x − 0.", r`\frac{\ln(1 + x)}{x}`),
    ], "Es la pendiente de la secante."),
    duda("dl-multiplicar", "¿Por qué no cambia el sentido al multiplicar?", [
      paso("Comprobamos el signo de x.", r`x > 0`),
      paso("Multiplicamos los tres miembros.", r`x \cdot \frac{1}{1 + x} < \ln(1 + x) < x \cdot 1`),
    ], "Solo cambiaría al multiplicar por un negativo."),
  ]),
  // ── Taylor ─────────────────────────────────────────────────────────────
  ejercicio(20, "taylor-seno-triple", [
    duda("st-cambio", "¿Por qué podemos cambiar u por 3x?", [
      paso("Recordamos que el desarrollo vale para todo u.", r`\operatorname{sen} u = u - \frac{u^3}{6} + \cdots`),
      paso("Sustituimos u = 3x.", r`3x - \frac{(3x)^3}{6}`),
    ], "Es más rápido que derivar tres veces."),
    duda("st-nueve", "¿Cómo sale 9/2?", [
      paso("Calculamos (3x)³.", r`(3x)^3 = 27x^3`),
      paso("Simplificamos 27 entre 6.", r`\frac{27}{6} = \frac{9}{2}`),
    ], "No hay término en x²: el seno es impar."),
    duda("st-punto", "¿Por qué x = 0,1?", [
      paso("Buscamos el x con 3x = 0,3.", r`3x = 0{,}3`),
      paso("Despejamos.", r`x = 0{,}1`),
    ], "Así sen 0,3 es f(0,1)."),
    duda("st-cota", "¿De dónde sale el 81?", [
      paso("Derivamos cuatro veces sen 3x: cada vez sale un 3.", r`f^{(4)}(x) = 3^4 \operatorname{sen} 3x`),
      paso("Acotamos el seno por 1.", r`|81 \operatorname{sen} 3c| \le 81`),
    ], "El error real es todavía menor."),
  ]),
  ejercicio(21, "taylor-x-exponencial", [
    duda("xe-exponencial", "¿Cómo queda la exponencial con −x?", [
      paso("Partimos del desarrollo de e elevado a u.", r`e^u = 1 + u + \frac{u^2}{2} + \cdots`),
      paso("Sustituimos u = −x: los signos se alternan.", r`1 - x + \frac{x^2}{2}`),
    ], "Basta hasta x², porque luego multiplicamos por x."),
    duda("xe-grado", "¿Por qué nos quedamos con tres términos?", [
      paso("Multiplicamos cada término por x.", r`x - x^2 + \frac{x^3}{2}`),
      paso("Comprobamos que el siguiente sería de grado 4.", r`-\frac{x^4}{6}`),
    ], "El polinomio de grado 3 llega hasta x³."),
    duda("xe-uno", "¿Por qué 1/e es f(1)?", [
      paso("Sustituimos x = 1.", r`f(1) = 1 \cdot e^{-1}`),
      paso("Lo escribimos como fracción.", r`e^{-1} = \frac{1}{e}`),
    ], "1/e ≈ 0,368: el error real es 0,13."),
    duda("xe-derivada", "¿Cómo sale la cuarta derivada?", [
      paso("Derivamos una vez con la regla del producto.", r`f'(x) = (1 - x)\,e^{-x}`),
      paso("Repetimos: cada vez el número cambia de signo y crece en 1.", r`f''(x) = (x - 2)\,e^{-x},\quad f'''(x) = (3 - x)\,e^{-x}`),
    ], "Y la cuarta es (x − 4) por e elevado a −x."),
  ]),
  ejercicio(22, "taylor-ln-medio", [
    duda("lm-signos", "¿Por qué todos los términos quedan negativos?", [
      paso("Sustituimos u = −x en cada término.", r`-x - \frac{x^2}{2} - \frac{x^3}{3}`),
      paso("Vemos que el cuadrado no cambia el signo del −1/2.", r`-\frac{(-x)^2}{2} = -\frac{x^2}{2}`),
    ], "Todos salen con signo menos."),
    duda("lm-derivadas", "¿Se puede comprobar con las derivadas?", [
      paso("Derivamos y evaluamos en 0.", r`f'(x) = -\frac{1}{1 - x},\quad f'(0) = -1`),
      paso("Seguimos derivando.", r`f''(0) = -1,\quad f'''(0) = -2`),
    ], "Y −2 entre 3! es −1/3: el mismo coeficiente."),
    duda("lm-punto", "¿Por qué x = 0,5?", [
      paso("Buscamos el x con 1 − x = 0,5.", r`1 - x = 0{,}5`),
      paso("Despejamos.", r`x = 0{,}5`),
    ], "ln 0,5 ≈ −0,693: el error real es 0,026."),
    duda("lm-cota", "¿Por qué el peor caso es c = 0,5?", [
      paso("Miramos el denominador: se hace pequeño cuando c crece.", r`(1 - c)^4`),
      paso("Tomamos el menor 1 − c posible.", r`1 - c \ge 0{,}5`),
    ], "Con eso el cociente es el mayor posible."),
  ]),
  ejercicio(23, "taylor-coseno-doble", [
    duda("cd-par", "¿Por qué no hay términos impares?", [
      paso("Recordamos que el coseno es par.", r`\cos(-u) = \cos u`),
      paso("Vemos que solo tiene potencias pares.", r`1 - \frac{u^2}{2} + \frac{u^4}{24}`),
    ], "Por eso P₄ coincide con P₅."),
    duda("cd-dos-tercios", "¿Cómo sale 2/3?", [
      paso("Calculamos (2x)⁴.", r`(2x)^4 = 16x^4`),
      paso("Simplificamos 16 entre 24.", r`\frac{16}{24} = \frac{2}{3}`),
    ], "Y (2x)²/2 = 2x²."),
    duda("cd-cuarto", "¿Qué aporta el término en x⁴?", [
      paso("Lo calculamos con x = 0,1.", r`\tfrac{2}{3} \cdot 0{,}0001 \approx 0{,}0000667`),
      paso("Lo sumamos a 1 − 0,02.", r`0{,}98 + 0{,}0000667`),
    ], "Cambia la quinta cifra decimal."),
    duda("cd-resto", "¿Por qué usamos el resto con la quinta derivada?", [
      paso("Escribimos el resto de orden 4.", r`R_4 = \frac{f^{(5)}(c)}{5!}\,x^5`),
      paso("Derivamos cinco veces: sale 2 elevado a 5.", r`f^{(5)}(x) = -32 \operatorname{sen} 2x`),
    ], "Con el resto de orden 5 la cota sería todavía menor."),
  ]),
  ejercicio(24, "taylor-exp-coseno", [
    duda("ec-hasta", "¿Hasta dónde desarrollamos cada factor?", [
      paso("Buscamos los productos que dan hasta x³.", r`x^3`),
      paso("Tomamos el coseno hasta x²: su siguiente término es de grado 4.", r`1 - \frac{x^2}{2}`),
    ], "Lo que pase de x³ lo dejamos."),
    duda("ec-cubo", "¿Cómo sale el término en x³?", [
      paso("Sumamos los productos que dan x³.", r`\tfrac{x^3}{6} \cdot 1 + x \cdot \left(-\tfrac{x^2}{2}\right)`),
      paso("Restamos las fracciones.", r`\frac{1}{6} - \frac{1}{2} = -\frac{1}{3}`),
    ], "El de x² se anula: 1/2 − 1/2."),
    duda("ec-mala", "¿Por qué la aproximación es tan mala?", [
      paso("Calculamos el valor real.", r`e \cos 1 \approx 1{,}469`),
      paso("Comparamos con 5/3.", r`1{,}667 - 1{,}469 \approx 0{,}2`),
    ], "x = 1 está lejos de 0: harían falta más términos."),
    duda("ec-derivada", "¿Cómo sale −4 e elevado a x por cos x?", [
      paso("Derivamos dos veces.", r`f''(x) = -2e^x \operatorname{sen} x`),
      paso("Derivamos otras dos.", r`f^{(4)}(x) = -4e^x \cos x`),
    ], "Cada dos derivadas sale un factor −2."),
  ]),
  ejercicio(25, "taylor-coeficientes", [
    duda("tg-geometrica", "¿Por qué una serie geométrica?", [
      paso("Recordamos su suma.", r`\frac{1}{1 - r} = 1 + r + r^2 + \cdots`),
      paso("Sacamos −2 del denominador para dejarlo así.", r`x - 2 = -2\left(1 - \frac{x}{2}\right)`),
    ], "Con r = x/2."),
    duda("tg-producto", "¿Cómo multiplicamos hasta x²?", [
      paso("Multiplicamos −3 por cada término.", r`-3 - \frac{3x}{2} - \frac{3x^2}{4}`),
      paso("Añadimos x² por 1.", r`-3 - \frac{3x}{2} + \frac{x^2}{4}`),
    ], "Y multiplicamos todo por −1/2."),
    duda("tg-logaritmo", "¿De dónde sale el desarrollo de ln(x + 1)?", [
      paso("Usamos el del logaritmo.", r`\ln(1 + x) = x - \frac{x^2}{2} + \cdots`),
      paso("Multiplicamos por c.", r`c\,x - \frac{c}{2}\,x^2`),
    ], "Luego lo agrupamos con a + bx."),
    duda("tg-igualar", "¿Por qué igualamos coeficientes?", [
      paso("Igualamos: dos polinomios iguales tienen los mismos coeficientes.", r`a = \tfrac{3}{2},\ b + c = \tfrac{3}{4},\ -\tfrac{c}{2} = -\tfrac{1}{8}`),
      paso("Resolvemos empezando por c.", r`c = \tfrac{1}{4} \Rightarrow b = \tfrac{1}{2}`),
    ], "Es un sistema de tres ecuaciones."),
    duda("tg-real", "¿Cuánto vale g(1) de verdad?", [
      paso("Sustituimos en g.", r`\tfrac{3}{2} + \tfrac{1}{2} + \tfrac{1}{4}\ln 2`),
      paso("Calculamos.", r`\approx 2{,}173`),
    ], "La aproximación 2,125 se queda cerca."),
  ]),
  // ── Optimización y representación ──────────────────────────────────────
  ejercicio(26, "almacen-tabique", [
    duda("al-paredes", "¿Por qué el tabique mide x?", [
      paso("Dibujamos el rectángulo con el tabique en medio, paralelo a uno de los lados.", r`x`),
      paso("Contamos las paredes: dos de x, dos de y y el tabique de x.", r`2x + 2y + x`),
    ], "El tabique cuesta distinto: va aparte."),
    duda("al-despejar", "¿Por qué despejamos y?", [
      paso("Usamos la superficie.", r`y = \frac{1000}{x}`),
      paso("Sustituimos para dejar una sola variable.", r`100y = \frac{100\,000}{x}`),
    ], "Así C depende solo de x."),
    duda("al-minimo", "¿Cómo sabemos que es un mínimo?", [
      paso("Derivamos otra vez.", r`C''(x) = \frac{200\,000}{x^3}`),
      paso("Comprobamos el signo en x = 25.", r`C''(25) > 0`),
    ], "Además C(25) = 4 000 + 4 000 = 8 000 €."),
    duda("al-borde", "¿Por qué el mínimo está en el borde?", [
      paso("Comprobamos el signo de C′ en el intervalo.", r`x < 25 \Rightarrow C'(x) < 0`),
      paso("Calculamos el coste al final del intervalo.", r`C(20) = 3200 + 5000 = 8200`),
    ], "Si decrece todo el rato, el menor valor está al final: en x = 10 costaría 11 600 €."),
  ]),
  ejercicio(27, "almacen-cristal", [
    duda("cr-ladrillo", "¿Por qué hay x + 2y de ladrillo?", [
      paso("Contamos las paredes de ladrillo: la de enfrente del cristal y los dos lados.", r`x + y + y`),
      paso("Multiplicamos por 50.", r`50(x + 2y)`),
    ], "El cristal, de largo x, va a 71."),
    duda("cr-despejar", "¿Cómo sale 90 000?", [
      paso("Despejamos y.", r`y = \frac{900}{x}`),
      paso("Multiplicamos por 100.", r`100 \cdot \frac{900}{x} = \frac{90\,000}{x}`),
    ], "La pérdida queda solo en función de x."),
    duda("cr-raiz", "¿Cómo sale 300/11?", [
      paso("Despejamos x².", r`x^2 = \frac{90\,000}{121}`),
      paso("Sacamos la raíz de arriba y de abajo.", r`x = \frac{300}{11}`),
    ], "Y y = 900 · 11/300 = 33."),
    duda("cr-borde", "¿Por qué ahora el mínimo es 30?", [
      paso("Miramos el signo de P′ a la derecha de 27,27.", r`x > \tfrac{300}{11} \Rightarrow P'(x) > 0`),
      paso("Calculamos la pérdida al principio del intervalo.", r`P(30) = 3630 + 3000 = 6630`),
    ], "Si crece, el menor valor está al principio: planta cuadrada de 30 m."),
  ]),
  ejercicio(28, "naranjos", [
    duda("na-modelo", "¿Por qué 400 − 4x?", [
      paso("Restamos 4 naranjas por cada árbol añadido.", r`400 - 4x`),
      paso("Multiplicamos por los árboles que hay.", r`(60 + x)(400 - 4x)`),
    ], "Es la cosecha total."),
    duda("na-derivar", "¿Cómo derivamos el producto?", [
      paso("Usamos la regla del producto.", r`(uv)' = u'v + uv'`),
      paso("Sustituimos u = 60 + x y v = 400 − 4x.", r`1 \cdot (400 - 4x) + (60 + x)(-4)`),
    ], "Simplificando sale 160 − 8x."),
    duda("na-maximo", "¿Por qué N'' negativa da un máximo?", [
      paso("Vemos que la derivada pasa de positiva a negativa.", r`N'(19) > 0,\quad N'(21) < 0`),
      paso("Comprobamos que la cosecha sube y luego baja.", r`N''(20) = -8`),
    ], "Cada árbol de más quita lo que dan los demás."),
  ]),
  ejercicio(29, "autobus", [
    duda("au-plazas", "¿Por qué n llega solo a 14?", [
      paso("Sumamos las plazas.", r`36 + n \le 50`),
      paso("Despejamos.", r`n \le 14`),
    ], "El máximo tiene que caer en [0; 14]."),
    duda("au-derivada", "¿Cómo sale 24 − 2n?", [
      paso("Usamos la regla del producto.", r`(60 - n) + (36 + n)(-1)`),
      paso("Simplificamos.", r`24 - 2n`),
    ], "Igualando a 0 sale n = 12."),
    duda("au-bordes", "¿Comprobamos los bordes?", [
      paso("Calculamos el ingreso con 36 y con 50 personas.", r`I(0) = 2160,\quad I(14) = 50 \cdot 46 = 2300`),
      paso("Comparamos con el máximo.", r`2304 > 2300`),
    ], "El máximo está dentro, en 48 personas."),
  ]),
  ejercicio(30, "viga", [
    duda("vi-diagonal", "¿Por qué b² + h² = 16²?", [
      paso("Inscribimos el rectángulo en el círculo del tronco.", r`\text{diagonal} = 16`),
      paso("Aplicamos Pitágoras.", r`b^2 + h^2 = 256`),
    ], "La diagonal es un diámetro."),
    duda("vi-potencia", "¿Por qué elevamos a 3/2?", [
      paso("Despejamos h.", r`h = \sqrt{256 - b^2}`),
      paso("Elevamos al cubo.", r`h^3 = (256 - b^2)^{3/2}`),
    ], "La resistencia queda en función solo de b."),
    duda("vi-derivar", "¿Cómo derivamos?", [
      paso("Usamos la regla del producto.", r`(256 - b^2)^{3/2} + b \cdot \tfrac{3}{2}(256 - b^2)^{1/2}(-2b)`),
      paso("Sacamos factor común la raíz.", r`(256 - b^2)^{1/2}\,(256 - 4b^2)`),
    ], "Se anula en b² = 64."),
    duda("vi-borde", "¿Por qué no vale b = 16?", [
      paso("Probamos b = 16: la altura sería 0.", r`h = 0`),
      paso("Calculamos la resistencia.", r`R = 0`),
    ], "Es un mínimo; el máximo está en b = 8."),
  ]),
  ejercicio(31, "futbol", [
    duda("fu-resta", "¿Por qué una resta de arcotangentes?", [
      paso("Calculamos el ángulo hasta cada poste.", r`\operatorname{tg}\alpha_1 = \frac{36}{x},\quad \operatorname{tg}\alpha_2 = \frac{25}{x}`),
      paso("Restamos para quedarnos con el hueco de la portería.", r`\theta = \alpha_1 - \alpha_2`),
    ], "Más ángulo, más fácil meter gol."),
    duda("fu-derivar", "¿Cómo se deriva arctg(36/x)?", [
      paso("Usamos la regla de la cadena.", r`\frac{u'}{1 + u^2},\quad u = \frac{36}{x}`),
      paso("Simplificamos multiplicando arriba y abajo por x².", r`\frac{-36/x^2}{1 + 1296/x^2} = -\frac{36}{x^2 + 1296}`),
    ], "Igual con 25."),
    duda("fu-despejar", "¿Cómo despejamos x?", [
      paso("Multiplicamos en cruz.", r`25x^2 + 32\,400 = 36x^2 + 22\,500`),
      paso("Pasamos todo a un lado.", r`11x^2 = 9900 \Rightarrow x^2 = 900`),
    ], "x = 30 m: la media geométrica de 25 y 36."),
    duda("fu-maximo", "¿Por qué es un máximo?", [
      paso("Probamos un x muy pequeño: el ángulo tiende a 0.", r`x \to 0:\ \theta \to \tfrac{\pi}{2} - \tfrac{\pi}{2} = 0`),
      paso("Probamos un x muy grande: también tiende a 0.", r`x \to \infty:\ \theta \to 0`),
    ], "En medio hay un máximo, y es el único punto crítico."),
  ]),
  ejercicio(32, "temperaturas", [
    duda("te-empalme", "¿Por qué hace falta que empalmen?", [
      paso("Recordamos que Weierstrass pide continuidad en todo el intervalo.", r`T\ \text{continua en}\ [0;\,5]`),
      paso("Comprobamos que en t = 3 los dos tramos dan lo mismo.", r`T_1(3) = T_2(3) = 10`),
    ], "Si no empalmaran habría un salto."),
    duda("te-derivar", "¿Cómo derivamos T₁?", [
      paso("Escribimos T₁ como potencia.", r`100\left[(t - 6)^2 + 1\right]^{-1}`),
      paso("Derivamos con la regla de la cadena.", r`-100\left[(t - 6)^2 + 1\right]^{-2} \cdot 2(t - 6)`),
    ], "El signo lo da −(t − 6), positivo si t < 6."),
    duda("te-vertice", "¿Por qué t = 4 es un mínimo?", [
      paso("Vemos que T₂ es una parábola que abre hacia arriba.", r`T_2'' = 2 > 0`),
      paso("Calculamos su vértice.", r`T_2(4) = 9`),
    ], "Pero no es el mínimo absoluto: T₁ baja más."),
    duda("te-inicio", "¿Cuánto es 100/37?", [
      paso("Sustituimos t = 0 en T₁.", r`\frac{100}{36 + 1}`),
      paso("Dividimos.", r`\approx 2{,}70`),
    ], "Es la temperatura al empezar."),
  ]),
  ejercicio(33, "oxigeno", [
    duda("ox-empalme", "¿Por qué miramos t = 2 en las dos fórmulas?", [
      paso("Comprobamos que no hay salto al cambiar de fórmula.", r`C_1(2) = C_2(2)`),
      paso("Así podemos usar Weierstrass en [0; 3].", r`C\ \text{continua}`),
    ], "Los extremos se buscan tramo a tramo."),
    duda("ox-baja", "¿Por qué C₁ decrece?", [
      paso("Miramos el signo de 2t − 6 en [0; 2].", r`2t - 6 \le -2 < 0`),
      paso("Multiplicamos por 5.", r`C_1' < 0`),
    ], "Su vértice está en t = 3, fuera del tramo."),
    duda("ox-cociente", "¿Cómo sale t² − 1?", [
      paso("Aplicamos la regla del cociente al numerador.", r`(2t - 1)(t^2 + 1) - (t^2 - t + 1)\,2t`),
      paso("Desarrollamos y simplificamos.", r`t^2 - 1`),
    ], "Para t ≥ 2 es positivo."),
    duda("ox-candidatos", "¿Por qué no hay más candidatos?", [
      paso("Repasamos el signo de la derivada en cada tramo.", r`C_1' < 0,\quad C_2' > 0`),
      paso("Nos quedamos con los extremos de los tramos.", r`t = 0,\ 2,\ 3`),
    ], "No hay puntos críticos dentro."),
    duda("ox-larga", "¿Por qué tiende a 50?", [
      paso("Dividimos arriba y abajo entre t².", r`50\,\frac{1 - \frac{1}{t} + \frac{1}{t^2}}{1 + \frac{1}{t^2}}`),
      paso("Pasamos al límite.", r`50 \cdot \frac{1}{1} = 50`),
    ], "La concentración se recupera hasta 50."),
  ]),
  ejercicio(34, "concentracion", [
    duda("co-derivada", "¿Cómo sale 1 − t²?", [
      paso("Aplicamos la regla del cociente.", r`\frac{(t^2 + 1) - t \cdot 2t}{(t^2 + 1)^2}`),
      paso("Simplificamos el numerador.", r`1 - t^2`),
    ], "Es positivo si t < 1 y negativo si t > 1."),
    duda("co-larga", "¿Por qué tiende a 0?", [
      paso("Dividimos entre t².", r`\frac{100/t}{1 + 1/t^2}`),
      paso("Pasamos al límite.", r`\frac{0}{1} = 0`),
    ], "La sustancia se elimina con el tiempo."),
    duda("co-minimo", "¿Por qué no hay mínimo después?", [
      paso("Vemos que después de t = 1 decrece y se acerca a 0.", r`C(t) > 0\ \text{si}\ t > 0`),
      paso("Comprobamos que solo vale 0 en t = 0.", r`C(0) = 0`),
    ], "El 0 de la cola no se alcanza."),
    duda("co-inecuacion", "¿Cómo se resuelve la inecuación?", [
      paso("Pasamos todo a un lado y dividimos entre 10.", r`3t^2 - 10t + 3 < 0`),
      paso("Calculamos las raíces.", r`t = \frac{10 \pm 8}{6} = 3,\ \tfrac{1}{3}`),
    ], "Entre las raíces la parábola es negativa."),
    duda("co-horas", "¿Cuánto son 8/3 h?", [
      paso("Separamos las horas.", r`\tfrac{8}{3} = 2 + \tfrac{2}{3}`),
      paso("Pasamos 2/3 de hora a minutos.", r`\tfrac{2}{3} \cdot 60 = 40`),
    ], "2 h 40 min: más de 2 horas."),
  ]),
  ejercicio(35, "estudio-cuadrado", [
    duda("ec2-continua", "¿Por qué es continua en el resto?", [
      paso("Vemos que es un cociente de polinomios.", r`\frac{x^2}{x - 2}`),
      paso("Comprobamos dónde se anula el denominador.", r`x - 2 = 0 \iff x = 2`),
    ], "Fuera de 2 es continua y derivable."),
    duda("ec2-signo", "¿Cómo sabemos el signo de cada lateral?", [
      paso("Miramos el numerador cerca de 2.", r`x^2 \to 4 > 0`),
      paso("Miramos el denominador a cada lado.", r`x < 2:\ x - 2 < 0;\quad x > 2:\ x - 2 > 0`),
    ], "4 entre algo pequeño negativo baja; entre algo pequeño positivo sube."),
    duda("ec2-oblicua", "¿Por qué la parte entera es la asíntota?", [
      paso("Dividimos x² entre x − 2.", r`x^2 = (x - 2)(x + 2) + 4`),
      paso("Comprobamos que el resto tiende a 0.", r`\frac{4}{x - 2} \to 0`),
    ], "La gráfica se pega a y = x + 2 por los dos lados."),
    duda("ec2-derivar", "¿Cómo derivamos?", [
      paso("Aplicamos la regla del cociente.", r`\frac{2x(x - 2) - x^2}{(x - 2)^2}`),
      paso("Simplificamos el numerador.", r`x^2 - 4x = x(x - 4)`),
    ], "El denominador es un cuadrado: no cambia el signo."),
    duda("ec2-extremos", "¿Cómo sabemos cuál es máximo y cuál mínimo?", [
      paso("Estudiamos el signo de x(x − 4).", r`x < 0:\ +;\quad 0 < x < 4:\ -;\quad x > 4:\ +`),
      paso("Vemos dónde pasa de subir a bajar y al revés.", r`0:\ + \to -;\quad 4:\ - \to +`),
    ], "En 0 hay un máximo y en 4 un mínimo."),
    duda("ec2-sumar", "¿Por qué sumamos 1?", [
      paso("Pasamos −1 al otro lado.", r`f(x) + 1 \le 0`),
      paso("Ponemos denominador común.", r`\frac{x^2 + x - 2}{x - 2}`),
    ], "Así comparamos con 0, que es más fácil."),
    duda("ec2-dos", "¿Por qué el 2 no entra?", [
      paso("Comprobamos que 2 no está en el dominio.", r`f(2)\ \text{no existe}`),
      paso("Comprobamos que −2 y 1 cumplen la igualdad.", r`f(-2) = f(1) = -1`),
    ], "Los extremos −2 y 1 entran; el 2, no."),
  ]),
  ejercicio(36, "estudio-racional", [
    duda("er-uno", "¿Por qué no es continua en 1?", [
      paso("Comprobamos el denominador.", r`(1 - 1)^2 = 0`),
      paso("Vemos que f(1) no existe.", r`\frac{1}{0}`),
    ], "En el resto es un cociente de polinomios."),
    duda("er-sube", "¿Por qué sube por los dos lados?", [
      paso("Vemos que el denominador es un cuadrado, siempre positivo.", r`(x - 1)^2 > 0`),
      paso("Miramos el numerador cerca de 1.", r`x \to 1 > 0`),
    ], "Algo positivo entre algo pequeño positivo crece sin límite."),
    duda("er-derivada", "¿Cómo se simplifica la derivada?", [
      paso("Aplicamos la regla del cociente.", r`\frac{(x - 1)^2 - x \cdot 2(x - 1)}{(x - 1)^4}`),
      paso("Sacamos factor común x − 1 y lo tachamos.", r`\frac{(x - 1) - 2x}{(x - 1)^3}`),
    ], "Arriba queda −(x + 1)."),
    duda("er-absoluto", "¿Por qué el mínimo es absoluto?", [
      paso("Comparamos con el límite en el infinito, que es 0.", r`0 > -\tfrac{1}{4}`),
      paso("Comprobamos que solo es negativa si x < 0.", r`f(x) < 0 \iff x < 0`),
    ], "Con x negativo nunca baja de −1/4."),
    duda("er-corte", "¿Por qué probamos 2 y 3?", [
      paso("Calculamos h en algunos valores.", r`h(1{,}5) = 6{,}75,\quad h(2) = 1`),
      paso("Buscamos el primero con signo distinto.", r`h(3) = -5{,}25`),
    ], "Por Bolzano, h se anula entre 2 y 3."),
  ]),
];

import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de los problemas de la hoja del cuaderno `cal4-ejercicios` (Tema 4;
 * `ejercicios/uni-calc/VariasVariablesExamen.tsx`). Van detrás de los 20 ejercicios propios, así que el `index` empieza
 * en 20. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";
/** Los ejercicios propios del cuaderno van delante. */
const BASE = 20;

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `cal4x-${id}`,
  question,
  steps,
  result: { say: result },
});

/** Un ejercicio con una duda en cada paso, en orden (la primera va al paso 1). */
const ejercicio = (local: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `cal4x-${slug}`,
  setId: "cal4-ejercicios",
  index: BASE + local,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_CAL4_EXAMEN: ExerciseDoubts[] = [
  // ── Límites y continuidad ──────────────────────────────────────────────
  ejercicio(0, "sin-limite", [
    duda("sl-rectas", "¿Por qué probamos con rectas?", [
      paso("Recordamos que si el límite existe, vale lo mismo por cualquier camino.", r`\lim_{(x, y) \to (0, 0)} f = L`),
      paso("Ponemos y = mx: queda una función de x sola.", r`f(x, mx) = \frac{1 + 2m^2}{1 - 3m^2}`),
    ], "Si dos caminos dan valores distintos, no hay límite."),
    duda("sl-valores", "¿Cómo salen 1 y −3/2?", [
      paso("Sustituimos m = 0.", r`\frac{1 + 0}{1 - 0} = 1`),
      paso("Sustituimos m = 1.", r`\frac{1 + 2}{1 - 3} = -\frac{3}{2}`),
    ], "Dos valores distintos: el límite no existe."),
  ]),
  ejercicio(1, "polares", [
    duda("po-grado", "¿Por qué sobra una r?", [
      paso("Contamos el grado de arriba.", r`x^2y^3 = r^5\cos^2\theta\operatorname{sen}^3\theta`),
      paso("Contamos el de abajo.", r`x^4 + y^4 = r^4(\cos^4\theta + \operatorname{sen}^4\theta)`),
    ], "Al dividir queda r elevado a 1."),
    duda("po-cota", "¿Por qué cos⁴ + sen⁴ no baja de 1/2?", [
      paso("Escribimos a = cos² y b = sen², con a + b = 1.", r`a^2 + b^2 = (a + b)^2 - 2ab = 1 - 2ab`),
      paso("Usamos que ab es como mucho 1/4.", r`1 - 2\cdot\frac{1}{4} = \frac{1}{2}`),
    ], "Y arriba, cos² sen³ no pasa de 1."),
    duda("po-uniforme", "¿Por qué hace falta que la cota no dependa del ángulo?", [
      paso("Recordamos que en polares el ángulo puede cambiar mientras r va a 0.", r`\theta = \theta(r)`),
      paso("Usamos una cota que vale para todos los ángulos.", r`|f| \le 2r`),
    ], "Así cubrimos todos los caminos a la vez."),
  ]),
  ejercicio(2, "seno-log", [
    duda("sg-infinitesimos", "¿Podemos usar infinitésimos con dos variables?", [
      paso("Llamamos u a lo de dentro, que tiende a 0.", r`u = x^2 + y^2 \to 0,\quad v = x^2y \to 0`),
      paso("Aplicamos los de una variable.", r`\operatorname{sen}u \sim u,\quad \ln(1 + v) \sim v`),
    ], "Valen igual, porque lo de dentro tiende a 0."),
    duda("sg-separar", "¿Cómo separamos la fracción?", [
      paso("Repartimos el numerador.", r`\frac{x^2 + y^2}{x^2 + y^2} + \frac{x^2y}{x^2 + y^2}`),
      paso("Simplificamos el primero.", r`1 + \frac{x^2y}{x^2 + y^2}`),
    ], "Solo falta ver a qué tiende el segundo."),
    duda("sg-cota", "¿Por qué x²/(x² + y²) no pasa de 1?", [
      paso("Comparamos numerador y denominador.", r`x^2 \le x^2 + y^2`),
      paso("Multiplicamos por |y|.", r`\frac{x^2|y|}{x^2 + y^2} \le |y|`),
    ], "Y |y| tiende a 0."),
  ]),
  ejercicio(3, "circunferencia", [
    duda("ci-fuera", "¿Por qué es continua fuera de la circunferencia?", [
      paso("Vemos que arriba y abajo hay polinomios, que son continuos.", r`xy,\quad x^2 + y^2 - 1`),
      paso("Comprobamos que el denominador no se anula fuera.", r`x^2 + y^2 \ne 1`),
    ], "Cociente de continuas con denominador no nulo."),
    duda("ci-infinito", "¿Por qué se va a infinito?", [
      paso("Miramos arriba: tiende a ab, que no es 0.", r`xy \to ab \ne 0`),
      paso("Miramos abajo: tiende a 0.", r`x^2 + y^2 - 1 \to 0`),
    ], "Algo no nulo entre algo que va a 0 no puede tender a f = 0."),
    duda("ci-camino", "¿Por qué ese camino?", [
      paso("Elegimos una curva que pasa por (1; 0) en la que el denominador vale y.", r`x^2 + y^2 - 1 = y`),
      paso("Simplificamos f en ella.", r`\frac{xy}{y} = x \to 1`),
    ], "Por y = 0 da 0: dos valores distintos."),
  ]),

  // ── Derivadas y plano tangente ─────────────────────────────────────────
  ejercicio(4, "diferenciable", [
    duda("di-ejes", "¿Por qué f vale 0 sobre los ejes?", [
      paso("Ponemos y = 0.", r`f(h, 0) = h\cdot 0\cdot\operatorname{sen}\frac{1}{h^2} = 0`),
      paso("Hacemos el cociente de la definición.", r`\frac{0 - 0}{h} = 0`),
    ], "Igual con x = 0: las dos parciales valen 0."),
    duda("di-definicion", "¿Qué significa que sea diferenciable?", [
      paso("Comparamos f con su plano tangente.", r`f(h, k) \approx f(0, 0) + f_x h + f_y k`),
      paso("Pedimos que el error sea pequeño frente a la distancia.", r`\frac{\text{error}}{\sqrt{h^2 + k^2}} \to 0`),
    ], "Aquí el plano tangente es z = 0."),
    duda("di-cota", "¿Por qué |hk| no pasa de r²?", [
      paso("Escribimos h y k en polares.", r`|hk| = r^2|\cos\theta\operatorname{sen}\theta|`),
      paso("Acotamos el seno y el coseno.", r`|\cos\theta\operatorname{sen}\theta| \le 1`),
    ], "De hecho no pasa de r²/2."),
  ]),

  // ── Gradiente y regla de la cadena ─────────────────────────────────────
  ejercicio(5, "normal-interior", [
    duda("ni-punto", "¿Por qué la ordenada es √2?", [
      paso("Sustituimos x = 1/√2 en la curva.", r`4\cdot\frac{1}{2} + y^2 = 4`),
      paso("Despejamos y tomamos la positiva.", r`y^2 = 2 \Rightarrow y = \sqrt{2}`),
    ], "El punto es (1/√2; √2)."),
    duda("ni-interior", "¿Por qué cambiamos el signo del gradiente?", [
      paso("Recordamos que el gradiente apunta hacia donde g crece.", r`g = 4x^2 + y^2`),
      paso("Vemos que fuera de la elipse g es mayor que 4.", r`g > 4\ \text{fuera},\quad g < 4\ \text{dentro}`),
    ], "Hacia dentro es el opuesto del gradiente."),
    duda("ni-producto", "¿Cómo sale √10/2?", [
      paso("Multiplicamos componente a componente.", r`(-\sqrt{2})\cdot(-2) + \left(-\tfrac{\sqrt{2}}{2}\right)(-1) = \frac{5\sqrt{2}}{2}`),
      paso("Dividimos entre √5.", r`\frac{5\sqrt{2}}{2\sqrt{5}} = \frac{\sqrt{10}}{2}`),
    ], "Es positivo: f crece hacia dentro de la elipse."),
  ]),
  ejercicio(6, "hacia-punto", [
    duda("hp-unitario", "¿Por qué dividimos entre 3?", [
      paso("Calculamos el módulo del vector.", r`\sqrt{1 + 4 + 4} = 3`),
      paso("Dividimos para que mida 1.", r`\frac{(1, 2, -2)}{3}`),
    ], "La derivada direccional se hace con vectores unitarios."),
    duda("hp-gradiente", "¿Cómo sale el gradiente en P?", [
      paso("Derivamos respecto de cada variable.", r`f_x = 2y,\ f_y = 2x,\ f_z = -2z`),
      paso("Sustituimos P = (2; −1; 1).", r`(-2, 4, -2)`),
    ], "Luego multiplicamos por u: (−2 + 8 + 4)/3."),
    duda("hp-maxima", "¿Por qué el máximo está en la dirección del gradiente?", [
      paso("Escribimos el producto con el ángulo.", r`\nabla f\cdot\vec{u} = |\nabla f|\cos\alpha`),
      paso("Vemos que es máximo con α = 0.", r`\cos 0 = 1`),
    ], "El valor máximo es el módulo del gradiente."),
  ]),

  // ── Extremos libres y absolutos ────────────────────────────────────────
  ejercicio(7, "tres-variables", [
    duda("tv-raiz", "¿Por qué y = 2x y no −2x?", [
      paso("Despejamos y².", r`y^2 = 4x^2`),
      paso("Usamos que x e y son positivos.", r`y = 2x`),
    ], "El enunciado pide x, y, z positivos."),
    duda("tv-z", "¿Cómo salen z = y y z³ = y?", [
      paso("Sustituimos y = 2x en la parcial en y.", r`\frac{2x}{2x} - \frac{z^2}{y^2} = 0 \Rightarrow z^2 = y^2`),
      paso("Despejamos en la parcial en z.", r`\frac{2z}{y} = \frac{2}{z^2} \Rightarrow z^3 = y`),
    ], "Con z positivo, z = y."),
    duda("tv-punto", "¿Por qué z = 1?", [
      paso("Juntamos z = y y z³ = y.", r`z^3 = z \Rightarrow z(z^2 - 1) = 0`),
      paso("Nos quedamos con la positiva.", r`z = 1`),
    ], "Entonces y = 1 y x = 1/2."),
    duda("tv-menores", "¿Cómo vemos que es mínimo con tres variables?", [
      paso("Calculamos los menores principales de la hessiana.", r`D_1 = 4,\quad D_2 = 4\cdot 3 - 4 = 8,\quad D_3 = 32`),
      paso("Aplicamos el criterio: todos positivos.", r`D_1, D_2, D_3 > 0`),
    ], "Hessiana definida positiva: mínimo."),
  ]),
  ejercicio(8, "silla-maximo", [
    duda("sm-producto", "¿Cómo derivamos el producto?", [
      paso("Derivamos la exponencial respecto de x: sale ella misma.", r`\left(e^{x - y}\right)_x = e^{x - y}`),
      paso("Sumamos la derivada del paréntesis.", r`e^{x - y}(x^2 - 2y^2) + e^{x - y}\cdot 2x`),
    ], "Respecto de y la exponencial saca un signo menos."),
    duda("sm-igualar", "¿Cómo sale x = 2y?", [
      paso("Despejamos x² − 2y² en cada ecuación.", r`x^2 - 2y^2 = -2x,\quad x^2 - 2y^2 = -4y`),
      paso("Igualamos.", r`-2x = -4y \Rightarrow x = 2y`),
    ], "Luego sustituimos en una de ellas."),
    duda("sm-y", "¿Cómo salen y = 0 e y = −2?", [
      paso("Sustituimos x = 2y.", r`4y^2 - 2y^2 = -4y`),
      paso("Factorizamos.", r`2y(y + 2) = 0`),
    ], "Con x = 2y: (0; 0) y (−4; −2)."),
    duda("sm-hessiana", "¿Cómo decidimos con la hessiana?", [
      paso("Calculamos el determinante en (−4; −2).", r`e^{-4}\left((-6)(-12) - 64\right) = 8e^{-4} > 0`),
      paso("Miramos el signo de f_xx.", r`-6e^{-2} < 0`),
    ], "Determinante positivo y f_xx negativa: máximo."),
  ]),
  ejercicio(9, "circulo", [
    duda("cr-interior", "¿Por qué todo el eje OY es crítico?", [
      paso("Resolvemos f_y = 0.", r`x^2 = 0 \Rightarrow x = 0`),
      paso("Comprobamos que con x = 0 también f_x = 0.", r`2\cdot 0\cdot y = 0`),
    ], "En todos esos puntos f vale 0."),
    duda("cr-borde", "¿Por qué sustituimos x²?", [
      paso("Despejamos de la circunferencia.", r`x^2 = 1 - y^2`),
      paso("Lo ponemos en f.", r`f = (1 - y^2)y`),
    ], "Así el borde es una función de y en [−1; 1]."),
    duda("cr-comparar", "¿Cómo sale 2√3/9?", [
      paso("Sustituimos y = 1/√3.", r`\left(1 - \frac{1}{3}\right)\frac{1}{\sqrt{3}} = \frac{2}{3\sqrt{3}}`),
      paso("Racionalizamos.", r`\frac{2}{3\sqrt{3}} = \frac{2\sqrt{3}}{9}`),
    ], "Es mayor que 0, el valor dentro: es el máximo."),
  ]),
  ejercicio(10, "senos-cuadrado", [
    duda("sq-restar", "¿Por qué cos x = cos y da x = y?", [
      paso("Restamos las dos ecuaciones.", r`\cos x - \cos y = 0`),
      paso("Usamos que el coseno es inyectivo en [0; π/2].", r`x, y \in [0;\ \tfrac{\pi}{2}] \Rightarrow x = y`),
    ], "En ese intervalo el coseno es decreciente."),
    duda("sq-segundo", "¿Cómo sale la ecuación de segundo grado?", [
      paso("Escribimos cos 2x con el ángulo doble.", r`\cos 2x = 2\cos^2 x - 1`),
      paso("Resolvemos en c = cos x.", r`2c^2 + c - 1 = 0 \Rightarrow c = \tfrac{1}{2}\ \text{o}\ c = -1`),
    ], "c = −1 no está en el intervalo: x = π/3."),
    duda("sq-lado", "¿Cómo vemos el máximo de 1 + sen y + cos y?", [
      paso("Derivamos.", r`\cos y - \operatorname{sen}y = 0 \Rightarrow y = \tfrac{\pi}{4}`),
      paso("Evaluamos.", r`1 + \tfrac{\sqrt{2}}{2} + \tfrac{\sqrt{2}}{2} = 1 + \sqrt{2}`),
    ], "En los extremos del lado vale 2."),
    duda("sq-comparar", "¿Cómo comparamos 3√3/2 con 1 + √2?", [
      paso("Calculamos los dos.", r`\tfrac{3\sqrt{3}}{2} \approx 2{,}598,\quad 1 + \sqrt{2} \approx 2{,}414`),
      paso("Buscamos el menor de todos los candidatos.", r`f(0, 0) = 0`),
    ], "Máximo dentro, mínimo en la esquina."),
  ]),

  // ── Extremos condicionados ─────────────────────────────────────────────
  ejercicio(11, "recta-origen", [
    duda("ro-lagrange", "¿Qué hacemos con la lagrangiana?", [
      paso("Restamos λ por la ligadura a la función.", r`L = f - \lambda g`),
      paso("Igualamos a cero sus parciales en x e y.", r`L_x = 2x - \lambda = 0,\quad L_y = 2y - \lambda = 0`),
    ], "Junto con la ligadura, son tres ecuaciones."),
    duda("ro-circunferencias", "¿Qué tienen que ver las circunferencias?", [
      paso("Vemos que f = c es una circunferencia de radio √c.", r`x^2 + y^2 = c`),
      paso("Buscamos la más pequeña que toca la recta.", r`c = \tfrac{1}{2}`),
    ], "Ahí la recta es tangente a la circunferencia."),
    duda("ro-parabola", "¿Por qué no hay máximo?", [
      paso("Sustituimos y = 1 − x.", r`x^2 + (1 - x)^2 = 2x^2 - 2x + 1`),
      paso("Vemos que crece sin límite.", r`x \to \pm\infty \Rightarrow f \to +\infty`),
    ], "La recta no es acotada."),
  ]),
  ejercicio(12, "dos-ligaduras", [
    duda("dl-despejar", "¿Por qué despejamos en vez de usar Lagrange?", [
      paso("Despejamos x y z con las dos ligaduras.", r`x = -y,\quad z = 6 - y`),
      paso("Vemos que queda una sola variable libre.", r`f = f(y)`),
    ], "Con Lagrange sale lo mismo, con dos multiplicadores."),
    duda("dl-derivar", "¿Cómo sale y = 2?", [
      paso("Desarrollamos el cuadrado.", r`(6 - y)^2 = 36 - 12y + y^2`),
      paso("Derivamos e igualamos a 0.", r`6y - 12 = 0`),
    ], "Con y = 2: x = −2 y z = 4."),
    duda("dl-distancia", "¿Por qué es la distancia a una recta?", [
      paso("Recordamos que f es el cuadrado de la distancia al origen.", r`x^2 + y^2 + z^2 = d^2`),
      paso("Vemos que las dos ligaduras son dos planos que se cortan en una recta.", r`x + y = 0,\quad y + z = 6`),
    ], "La distancia es √24 = 2√6."),
  ]),
  ejercicio(13, "plano-circunferencia", [
    duda("pc-ecuaciones", "¿Cómo sale x = y?", [
      paso("Igualamos las dos parciales de la lagrangiana.", r`2\lambda x = -1 = 2\lambda y`),
      paso("Dividimos entre 2λ, que no es 0.", r`x = y`),
    ], "Con x² + y² = 2 sale x = ±1."),
    duda("pc-weierstrass", "¿Por qué hay máximo y mínimo seguro?", [
      paso("Usamos que la circunferencia es cerrada y acotada.", r`x^2 + y^2 = 2`),
      paso("Aplicamos Weierstrass a la función continua f.", r`\exists\ \max,\ \min`),
    ], "Por eso basta comparar los candidatos."),
    duda("pc-libres", "¿Por qué no tiene extremos libres?", [
      paso("Buscamos puntos críticos.", r`\nabla f = (-1, -1)`),
      paso("Vemos que el gradiente nunca se anula.", r`(-1, -1) \ne (0, 0)`),
    ], "Un plano inclinado no tiene cimas ni valles."),
  ]),
  ejercicio(14, "suma-cubos", [
    duda("sc-plantear", "¿Cuál es la ligadura?", [
      paso("Leemos el enunciado: los tres sumandos suman a.", r`x + y + z = a`),
      paso("Escribimos lo que minimizamos.", r`f = x^3 + y^3 + z^3`),
    ], "Es un extremo condicionado."),
    duda("sc-iguales", "¿Por qué salen iguales?", [
      paso("Igualamos las tres parciales al mismo λ.", r`3x^2 = 3y^2 = 3z^2`),
      paso("Usamos que son positivos.", r`x = y = z`),
    ], "Y la ligadura da a/3."),
    duda("sc-minimo", "¿Por qué es mínimo y no máximo?", [
      paso("Probamos con un reparto desigual.", r`x = a,\ y = z \to 0:\quad f \to a^3`),
      paso("Comparamos.", r`a^3 > \frac{a^3}{9}`),
    ], "Repartir por igual da la suma de cubos más pequeña."),
  ]),
  ejercicio(15, "piramide", [
    duda("pi-altura", "¿Por qué h² = l² − a²/2?", [
      paso("Calculamos la distancia del centro de la base a un vértice: media diagonal.", r`\frac{a\sqrt{2}}{2},\quad \left(\frac{a\sqrt{2}}{2}\right)^2 = \frac{a^2}{2}`),
      paso("Aplicamos Pitágoras con la arista lateral.", r`l^2 = h^2 + \frac{a^2}{2}`),
    ], "La arista, la altura y la media diagonal forman un triángulo rectángulo."),
    duda("pi-cuadrado", "¿Por qué maximizamos V²?", [
      paso("Vemos que V es positivo.", r`V > 0`),
      paso("Usamos que elevar al cuadrado conserva el orden de los positivos.", r`V_1 < V_2 \Leftrightarrow V_1^2 < V_2^2`),
    ], "Así nos quitamos la raíz de h."),
    duda("pi-raiz", "¿Por qué descartamos la otra raíz?", [
      paso("Calculamos la otra raíz.", r`a = \frac{5 + \sqrt{13}}{12}k \approx 0{,}72k`),
      paso("Comprobamos que pasa de k/4, y entonces l sería negativa.", r`l = \frac{k}{4} - a < 0`),
    ], "Solo vale a ≈ 0,116k."),
    duda("pi-medidas", "¿Cómo sale l?", [
      paso("Restamos a de k/4.", r`\frac{3k}{12} - \frac{5 - \sqrt{13}}{12}k`),
      paso("Simplificamos.", r`\frac{\sqrt{13} - 2}{12}k`),
    ], "Con l y a sale h por Pitágoras."),
  ]),
  ejercicio(16, "trigo", [
    duda("tr-despejar", "¿Cómo despejamos x, y, z?", [
      paso("Igualamos cada parcial de la lagrangiana a cero.", r`1 - 2\lambda x = 0,\ 1 - 4\lambda y = 0,\ 1 - 6\lambda z = 0`),
      paso("Despejamos cada variable.", r`x = \frac{1}{2\lambda},\ y = \frac{1}{4\lambda},\ z = \frac{1}{6\lambda}`),
    ], "Quedan en función de λ."),
    duda("tr-ligadura", "¿Cómo sale λ² = 11/24?", [
      paso("Sustituimos en la ligadura.", r`\frac{1}{4\lambda^2} + \frac{2}{16\lambda^2} + \frac{3}{36\lambda^2} = 1`),
      paso("Sumamos las fracciones.", r`\frac{1}{4\lambda^2}\cdot\frac{11}{6} = 1 \Rightarrow \lambda^2 = \frac{11}{24}`),
    ], "Tomamos λ positivo, porque las cantidades lo son."),
    duda("tr-suma", "¿Cómo sale √66/6?", [
      paso("Sumamos las fracciones.", r`\frac{1}{2} + \frac{1}{4} + \frac{1}{6} = \frac{11}{12}`),
      paso("Dividimos entre λ.", r`\frac{11}{12}\sqrt{\frac{24}{11}} = \frac{\sqrt{11\cdot 24}}{12} = \frac{\sqrt{66}}{6}`),
    ], "Con λ negativo sale el mínimo, −√66/6."),
  ]),
  ejercicio(17, "lata", [
    duda("la-area", "¿De dónde sale el área?", [
      paso("Sumamos las dos tapas.", r`2\pi r^2`),
      paso("Sumamos la pared, un rectángulo enrollado.", r`2\pi r\cdot h`),
    ], "Un litro son 1000 cm³."),
    duda("la-h2r", "¿Cómo sale h = 2r?", [
      paso("Despejamos λ de la ecuación en h.", r`2\pi r = \lambda\pi r^2 \Rightarrow \lambda = \frac{2}{r}`),
      paso("Sustituimos en la de r.", r`4\pi r + 2\pi h = \frac{2}{r}\cdot 2\pi rh = 4\pi h \Rightarrow h = 2r`),
    ], "La altura es igual al diámetro."),
    duda("la-radio", "¿Cómo sale r ≈ 5,42?", [
      paso("Sustituimos h = 2r en el volumen.", r`\pi r^2\cdot 2r = 1000`),
      paso("Despejamos r.", r`r^3 = \frac{500}{\pi} \approx 159{,}2`),
    ], "La raíz cúbica de 159,2 es 5,42."),
  ]),
  ejercicio(18, "rectas-rectangulo", [
    duda("rr-areas", "¿Cuáles son las cuatro áreas?", [
      paso("Cortamos el lado L en x y L − x.", r`x,\quad L - x`),
      paso("Cortamos el lado W en y y W − y.", r`y,\quad W - y`),
    ], "Cada rectángulo combina un trozo de cada lado."),
    duda("rr-factor", "¿Cómo sale el producto?", [
      paso("Sacamos factor común y² en los dos primeros.", r`y^2\left[x^2 + (L - x)^2\right]`),
      paso("Sacamos (W − y)² en los otros dos.", r`(W - y)^2\left[x^2 + (L - x)^2\right]`),
    ], "Y luego el corchete, que es común."),
    duda("rr-extremos", "¿Dónde es mínimo x² + (L − x)²?", [
      paso("Derivamos e igualamos a 0.", r`2x - 2(L - x) = 0 \Rightarrow x = \frac{L}{2}`),
      paso("Comparamos con los bordes.", r`\frac{L^2}{2}\ \text{en el centro},\quad L^2\ \text{en}\ x = 0\ \text{o}\ x = L`),
    ], "El máximo es el caso límite de una recta pegada al lado."),
  ]),
];

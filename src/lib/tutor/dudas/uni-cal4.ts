import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de alumno de cada ejercicio del cuaderno `cal4-ejercicios` (Tema 4, Funciones de
 * varias variables; `ejercicios/uni-calc/VariasVariablesEjercicios.tsx`). Una entrada por ejercicio, con `index` desde 0
 * y el paso desde 1. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt => ({
  id: `cal4-${id}`,
  question,
  steps,
  result: { say: result, ...(resultTex ? { tex: resultTex } : {}) },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `cal4-${slug}`,
  setId: "cal4-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_CAL4: ExerciseDoubts[] = [
  // ── Límites y continuidad ──────────────────────────────────────────────
  ejercicio(0, "rectas", [
    [1, duda("re-por-que", "¿Por qué probamos con rectas?", [
      paso("Buscamos caminos sencillos que lleguen al origen.", r`y = mx`),
      paso("Recordamos que, si el límite existiera, todos darían lo mismo.", r`\lim_S f = \lim_R f`),
    ], "Si dos rectas dan valores distintos, el límite no existe.")],
    [2, duda("re-simplificar", "¿Cómo desaparece la x?", [
      paso("Sacamos factor común x² arriba y abajo.", r`\frac{x^2(1 + 2m^2)}{x^2(3 + m^2)}`),
    ], "Queda una expresión que solo depende de m.")],
    [3, duda("re-depende", "¿Por qué basta con que dependa de m?", [
      paso("Damos dos valores a m y comparamos.", r`\frac{1}{3} \ne \frac{3}{4}`),
    ], "Dos caminos con límites distintos: no hay límite.")],
  ]),
  ejercicio(1, "polares", [
    [1, duda("po-candidato", "¿Por qué miramos primero las rectas?", [
      paso("Sustituimos y = mx y simplificamos.", r`\frac{m^2x^4}{(1 + m^2)x^2} = \frac{m^2x^2}{1 + m^2}`),
    ], "Tiende a 0 para todo m: 0 es el único valor posible.")],
    [2, duda("po-cambio", "¿Para qué cambiamos a polares?", [
      paso("Escribimos la distancia al origen como r.", r`x^2 + y^2 = r^2`),
    ], "Acercarse al origen es hacer r → 0 desde cualquier ángulo.")],
    [3, duda("po-simplificar", "¿Cómo sale r²?", [
      paso("Multiplicamos x² por y² en polares.", r`r^2\cos^2\theta \cdot r^2\operatorname{sen}^2\theta = r^4\cos^2\theta\operatorname{sen}^2\theta`),
      paso("Dividimos entre r².", r`\frac{r^4}{r^2} = r^2`),
    ], "Queda r² por algo acotado.")],
    [4, duda("po-cota", "¿Por qué podemos quitar el seno y el coseno?", [
      paso("Acotamos cada cuadrado por 1.", r`\cos^2\theta \le 1,\ \operatorname{sen}^2\theta \le 1`),
    ], "La cota r² no depende de θ y tiende a 0.")],
  ]),
  ejercicio(2, "infinitesimo", [
    [1, duda("in-variable", "¿Por qué podemos usar una sola variable?", [
      paso("Observamos que x e y solo aparecen juntas en x² + y².", r`u = x^2 + y^2`),
    ], "El límite doble se convierte en uno de una variable.")],
    [2, duda("in-equivalente", "¿Por qué sen u se parece a u?", [
      paso("Recordamos el límite fundamental del seno.", r`\lim_{u \to 0} \frac{\operatorname{sen} u}{u} = 1`),
    ], "Por eso son infinitésimos equivalentes.")],
    [3, duda("in-final", "¿Por qué da 1?", [
      paso("Cambiamos el seno por u y simplificamos.", r`\frac{u}{u} = 1`),
    ], "No queda ninguna indeterminación.")],
  ]),
  ejercicio(3, "continuidad", [
    [1, duda("co-condicion", "¿Qué hace falta para que sea continua?", [
      paso("Comparamos el límite con el valor en el punto.", r`\lim_{(x, y) \to (0, 0)} f = f(0, 0) = 0`),
    ], "Si el límite no existe, no es continua.")],
    [2, duda("co-eje", "¿Por qué vale 0 en el eje x?", [
      paso("Sustituimos y = 0: el numerador se anula.", r`\frac{x \cdot 0}{x^2} = 0`),
    ], "Por el eje el límite es 0.")],
    [3, duda("co-bisectriz", "¿Cómo sale 1/2?", [
      paso("Sustituimos y = x.", r`\frac{x \cdot x}{x^2 + x^2} = \frac{x^2}{2x^2}`),
    ], "Simplificando queda 1/2, distinto de 0.")],
  ]),
  // ── Derivadas y plano tangente ─────────────────────────────────────────
  ejercicio(4, "parciales", [
    [1, duda("pa-exponencial", "¿Por qué sale y delante de la exponencial?", [
      paso("Aplicamos la cadena: derivamos el exponente respecto de x.", r`\frac{\partial}{\partial x}(xy) = y`),
    ], "La derivada de e elevado a xy respecto de x es y por la exponencial.")],
    [2, duda("pa-y", "¿Por qué 2x³y?", [
      paso("Tratamos x³ como una constante y derivamos y².", r`x^3 \cdot 2y`),
    ], "Igual con los demás términos.")],
    [3, duda("pa-sustituir", "¿Por qué fx da 0?", [
      paso("Sustituimos y = 0: todos los términos llevan y.", r`3 \cdot 0 - 0 + 0 = 0`),
    ], "En fy, en cambio, queda −2 + 1.")],
  ]),
  ejercicio(5, "definicion", [
    [1, duda("de-formula", "¿Por qué no derivamos la fórmula?", [
      paso("Observamos que en el origen f no viene dada por la fórmula, sino por el valor 0.", r`f(0, 0) = 0`),
    ], "Hay que usar el límite del cociente incremental.")],
    [2, duda("de-eje", "¿Cuánto vale f sobre el eje x?", [
      paso("Sustituimos y = 0 con x = t.", r`f(t, 0) = \frac{t \cdot 0}{t^2} = 0`),
    ], "El cociente es 0 entre t, que vale 0.")],
    [3, duda("de-curioso", "¿Cómo puede tener parciales si no es continua?", [
      paso("Recordamos que las parciales solo miran los ejes.", r`(t, 0),\ (0, t)`),
    ], "Por la bisectriz f vale 1/2, pero eso no lo ven las parciales.")],
  ]),
  ejercicio(6, "plano", [
    [1, duda("pl-altura", "¿Por qué calculamos z₀?", [
      paso("Sustituimos el punto en f: es la tercera coordenada del punto de tangencia.", r`z_0 = f(1, 2)`),
    ], "El plano tiene que pasar por (1, 2, 3).")],
    [2, duda("pl-parciales", "¿Cómo sale 8?", [
      paso("Derivamos respecto de x: 3xy da 3y.", r`f_x = 2x + 3y`),
      paso("Sustituimos el punto.", r`2 + 6 = 8`),
    ], "Igual fy = 3x − 2y = −1.")],
    [3, duda("pl-formula", "¿De dónde sale la ecuación?", [
      paso("Juntamos las dos tangentes: pendiente fx en x y fy en y.", r`z - z_0 = f_x(x - x_0) + f_y(y - y_0)`),
    ], "Es el plano que pasa por el punto con esas pendientes.")],
    [4, duda("pl-simplificar", "¿Cómo sale 8x − y − 3?", [
      paso("Desarrollamos los paréntesis.", r`3 + 8x - 8 - y + 2`),
    ], "Agrupando constantes queda −3.")],
  ]),
  ejercicio(7, "diferencial", [
    [1, duda("di-elegir", "¿Por qué elegimos el punto (3, 4)?", [
      paso("Buscamos un punto cercano donde f sea fácil de calcular.", r`\sqrt{9 + 16} = 5`),
    ], "La raíz es exacta.")],
    [2, duda("di-derivada", "¿Cómo se deriva la raíz?", [
      paso("Aplicamos la cadena: 1 entre dos raíces, por 2x.", r`\frac{2x}{2\sqrt{x^2 + y^2}}`),
    ], "En (3, 4) queda 3/5; con y, 4/5.")],
    [3, duda("di-incrementos", "¿Por qué k es negativo?", [
      paso("Restamos los valores de y.", r`3{,}97 - 4 = -0{,}03`),
    ], "El punto nuevo tiene y menor.")],
    [4, duda("di-sumar", "¿Por qué sumamos df?", [
      paso("Usamos la aproximación lineal.", r`f(x_0 + h, y_0 + k) \approx f(x_0, y_0) + df`),
    ], "Queda 4,988; el valor exacto es 4,9881…")],
  ]),
  ejercicio(8, "hessiana", [
    [1, duda("he-primeras", "¿Cómo se deriva x³y²?", [
      paso("Derivamos x³ con y² fija.", r`3x^2 \cdot y^2`),
      paso("Derivamos y² con x³ fija.", r`x^3 \cdot 2y`),
    ], "Salen las dos primeras.")],
    [2, duda("he-cruzada", "¿Por qué basta una cruzada?", [
      paso("Comprobamos que las dos coinciden.", r`(3x^2y^2)_y = 6x^2y = (2x^3y)_x`),
    ], "Es el teorema de Schwarz.")],
    [3, duda("he-orden", "¿Dónde va cada derivada en la matriz?", [
      paso("Colocamos fxx y fyy en la diagonal y las cruzadas fuera.", r`\begin{pmatrix} f_{xx} & f_{xy} \\ f_{yx} & f_{yy} \end{pmatrix}`),
    ], "Con el punto (1, 1) quedan 6, 6, 6 y 2.")],
    [4, duda("he-determinante", "¿Cómo se calcula el determinante?", [
      paso("Restamos los productos de las diagonales.", r`6 \cdot 2 - 6 \cdot 6`),
    ], "12 − 36 = −24.")],
  ]),
  // ── Gradiente y regla de la cadena ─────────────────────────────────────
  ejercicio(9, "hacia-q", [
    [1, duda("hq-gradiente", "¿Cómo se calcula el gradiente con tres variables?", [
      paso("Derivamos respecto de cada variable.", r`(f_x, f_y, f_z) = (y, x, 2z)`),
      paso("Sustituimos P(1, 2, −1).", r`(2, 1, -2)`),
    ], "Tiene tres componentes.")],
    [2, duda("hq-vector", "¿Por qué Q − P?", [
      paso("Restamos coordenada a coordenada: es el vector que va de P a Q.", r`(3 - 1, 3 - 2, 1 + 1)`),
    ], "Su módulo es la raíz de 4 + 1 + 4.")],
    [3, duda("hq-unitario", "¿Por qué dividimos entre 3?", [
      paso("Hacemos unitario el vector.", r`u = \frac{(2, 1, 2)}{3}`),
    ], "La derivada direccional pide un vector de módulo 1.")],
    [4, duda("hq-maxima", "¿Por qué la máxima es el módulo?", [
      paso("Escribimos el producto escalar con el coseno.", r`\nabla f \cdot u = |\nabla f| \cos\alpha`),
    ], "El coseno vale como mucho 1, en la dirección del gradiente.")],
  ]),
  ejercicio(10, "maximo-crecimiento", [
    [1, duda("mc-gradiente", "¿Cómo sale (4, 4)?", [
      paso("Derivamos x²y respecto de cada variable.", r`(2xy,\ x^2)`),
      paso("Sustituimos (2, 1).", r`(4,\ 4)`),
    ], "Ese vector apunta hacia donde f sube más.")],
    [2, duda("mc-modulo", "¿Por qué 4√2?", [
      paso("Calculamos el módulo del gradiente.", r`\sqrt{16 + 16} = \sqrt{32}`),
    ], "La raíz de 32 es 4√2.")],
    [3, duda("mc-valor", "¿Cuánto sube por unidad?", [
      paso("Multiplicamos el gradiente por el unitario en su dirección.", r`(4, 4) \cdot \frac{(1, 1)}{\sqrt{2}} = \frac{8}{\sqrt{2}}`),
    ], "Simplificando, 4√2.")],
  ]),
  ejercicio(11, "cadena", [
    [1, duda("ca-formula", "¿De dónde sale la fórmula?", [
      paso("Multiplicamos la jacobiana de f por la del camino.", r`(f_x\ \ f_y) \begin{pmatrix} x' \\ y' \end{pmatrix}`),
    ], "Es el gradiente por la velocidad.")],
    [2, duda("ca-punto", "¿Cuánto valen x e y en π/4?", [
      paso("Evaluamos el coseno y el seno de 45 grados.", r`\cos\frac{\pi}{4} = \operatorname{sen}\frac{\pi}{4} = \frac{\sqrt{2}}{2}`),
      paso("Sustituimos en 2xy.", r`2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{2}}{2} = 1`),
    ], "Y x² vale 1/2.")],
    [3, duda("ca-derivadas", "¿Por qué la derivada del coseno es negativa?", [
      paso("Recordamos las derivadas trigonométricas.", r`(\cos t)' = -\operatorname{sen} t`),
    ], "En π/4 vale −√2/2.")],
    [4, duda("ca-sumar", "¿Cómo se suman?", [
      paso("Ponemos denominador común 4.", r`-\frac{2\sqrt{2}}{4} + \frac{\sqrt{2}}{4}`),
    ], "Queda −√2/4.")],
  ]),
  ejercicio(12, "implicita", [
    [1, duda("im-formula", "¿De dónde sale −Fx/Fy?", [
      paso("Derivamos F(x, y(x)) = 0 respecto de x con la cadena.", r`F_x + F_y\,y' = 0`),
      paso("Despejamos y′.", r`y' = -\frac{F_x}{F_y}`),
    ], "Vale si Fy no es 0.")],
    [2, duda("im-fx", "¿Cómo sale 9/4?", [
      paso("Elevamos 3/2 al cuadrado y multiplicamos por 3.", r`3 \cdot \frac{9}{4} = \frac{27}{4}`),
      paso("Restamos 3 por 3/2.", r`\frac{27}{4} - \frac{18}{4}`),
    ], "Quedan 9/4.")],
    [3, duda("im-fy", "¿Por qué comprobamos que Fy no es 0?", [
      paso("Recordamos la hipótesis del teorema de la función implícita.", r`F_y(x_0, y_0) \ne 0`),
    ], "Si fuera 0, y no tendría por qué ser función de x cerca del punto.")],
    [4, duda("im-dividir", "¿Por qué da −1?", [
      paso("Dividimos dos números iguales y ponemos el signo.", r`-\frac{9/4}{9/4}`),
    ], "La tangente es paralela a y = −x.")],
  ]),
  // ── Extremos libres y absolutos ────────────────────────────────────────
  ejercicio(13, "silla-minimo", [
    [1, duda("sm-sistema", "¿Por qué igualamos a 0?", [
      paso("Buscamos los puntos con plano tangente horizontal.", r`\nabla f = (0, 0)`),
    ], "Son los candidatos a extremo.")],
    [2, duda("sm-resolver", "¿Cómo se resuelve x⁴ = x?", [
      paso("Pasamos todo a un lado y sacamos factor común.", r`x(x^3 - 1) = 0`),
    ], "Sale x = 0 o x = 1; y = x² da y = 0 o y = 1.")],
    [3, duda("sm-hessiana", "¿Cómo sale −3 fuera de la diagonal?", [
      paso("Derivamos fx = 3x² − 3y respecto de y.", r`f_{xy} = -3`),
    ], "Y fxx = 6x, fyy = 6y.")],
    [4, duda("sm-origen", "¿Cómo sale −9?", [
      paso("Sustituimos x = y = 0 en la hessiana.", r`\begin{vmatrix} 0 & -3 \\ -3 & 0 \end{vmatrix} = -9`),
    ], "Negativo: silla.")],
    [5, duda("sm-uno", "¿Cómo sale 27?", [
      paso("Sustituimos x = y = 1.", r`\begin{vmatrix} 6 & -3 \\ -3 & 6 \end{vmatrix} = 36 - 9`),
    ], "Positivo con fxx > 0: mínimo.")],
  ]),
  ejercicio(14, "polinomio", [
    [1, duda("po-derivar", "¿Cómo se deriva xy?", [
      paso("Derivamos respecto de x con y fija.", r`(xy)_x = y`),
    ], "Por eso fx = 2x + y − 3.")],
    [2, duda("po-resolver", "¿Cómo se resuelve el sistema?", [
      paso("Despejamos x de la segunda ecuación.", r`x = -2y`),
      paso("Sustituimos en la primera.", r`-4y + y - 3 = 0`),
    ], "y = −1 y x = 2.")],
    [3, duda("po-constante", "¿Por qué la hessiana no depende del punto?", [
      paso("Derivamos dos veces un polinomio de grado 2.", r`f_{xx} = 2,\ f_{xy} = 1,\ f_{yy} = 2`),
    ], "Las segundas son constantes.")],
    [4, duda("po-valor", "¿Cómo sale −3?", [
      paso("Sustituimos x = 2, y = −1 término a término.", r`4 + (-2) + 1 - 6`),
    ], "El valor mínimo es −3.")],
  ]),
  ejercicio(15, "rectangulo", [
    [1, duda("rc-interior", "¿Está (1, 0) dentro del rectángulo?", [
      paso("Comprobamos cada coordenada.", r`0 < 1 < 2,\quad -1 < 0 < 1`),
    ], "Sí: es un candidato, con f = −1.")],
    [2, duda("rc-lados", "¿Por qué en x = 0 queda y²?", [
      paso("Sustituimos x = 0 en f.", r`0 + y^2 - 0`),
      paso("Sustituimos x = 2.", r`4 + y^2 - 4`),
    ], "En los dos lados verticales f vale y²; su mínimo está en y = 0.")],
    [3, duda("rc-horizontales", "¿Cómo sale (x − 1)²?", [
      paso("Sustituimos y² = 1.", r`x^2 + 1 - 2x`),
    ], "Es el cuadrado de x − 1.")],
    [4, duda("rc-esquinas", "¿Por qué hay que mirar las esquinas?", [
      paso("Observamos que en ellas cambia el tramo del borde.", r`(0, \pm 1),\ (2, \pm 1)`),
    ], "Pueden ser extremos aunque ninguna derivada se anule.")],
    [5, duda("rc-comparar", "¿Cómo decidimos?", [
      paso("Ordenamos todos los valores de los candidatos.", r`-1,\ 0,\ 0,\ 1`),
    ], "El mayor es el máximo absoluto y el menor, el mínimo.")],
  ]),
  // ── Extremos condicionados ─────────────────────────────────────────────
  ejercicio(16, "producto", [
    [1, duda("pr-gradientes", "¿Cómo salen esas ecuaciones?", [
      paso("Calculamos los dos gradientes.", r`\nabla f = (y, x),\ \nabla g = (1, 1)`),
    ], "Igualamos componente a componente con λ.")],
    [2, duda("pr-condicion", "¿Por qué x = y?", [
      paso("Observamos que las dos son iguales a λ.", r`x = \lambda = y`),
    ], "En la recta, x + x = 6.")],
    [3, duda("pr-maximo", "¿Cómo sabemos que es máximo?", [
      paso("Probamos otro punto de la recta.", r`f(2, 4) = 8 < 9`),
    ], "Sustituyendo y = 6 − x sale una parábola que baja a los lados.")],
  ]),
  ejercicio(17, "circunferencia", [
    [1, duda("ci-gradientes", "¿Por qué 2λx?", [
      paso("Derivamos la condición x² + y² − 8.", r`\nabla g = (2x,\ 2y)`),
    ], "∇f = (1, 1) tiene que ser λ veces ese vector.")],
    [2, duda("ci-igualar", "¿Por qué x = y?", [
      paso("Igualamos las dos expresiones de 1.", r`2\lambda x = 2\lambda y`),
      paso("Dividimos entre 2λ, que no es 0.", r`x = y`),
    ], "Si λ fuera 0, la primera ecuación diría 1 = 0.")],
    [3, duda("ci-compacta", "¿Por qué basta evaluar?", [
      paso("Recordamos que la circunferencia es cerrada y acotada.", r`x^2 + y^2 = 8`),
    ], "Por Weierstrass el máximo y el mínimo existen: son esos dos.")],
  ]),
  ejercicio(18, "tres-sumandos", [
    [1, duda("ts-funcion", "¿Qué maximizamos?", [
      paso("Escribimos el producto de los tres sumandos.", r`f = xyz`),
    ], "La condición es que sumen 12.")],
    [2, duda("ts-gradiente", "¿Cómo sale yz?", [
      paso("Derivamos xyz respecto de x.", r`f_x = yz`),
    ], "Igual con y y con z.")],
    [3, duda("ts-dividir", "¿Por qué podemos dividir entre z?", [
      paso("Recordamos que los sumandos son positivos.", r`z > 0`),
    ], "De yz = xz sale y = x.")],
    [4, duda("ts-valor", "¿Cuánto vale el producto?", [
      paso("Multiplicamos los tres cuatros.", r`4 \cdot 4 \cdot 4 = 64`),
    ], "Es el mayor producto posible.")],
  ]),
  ejercicio(19, "distancia-plano", [
    [1, duda("dp-cuadrado", "¿Por qué el cuadrado de la distancia?", [
      paso("Comparamos: la raíz es creciente, así que el mínimo está en el mismo punto.", r`d = \sqrt{f}`),
    ], "Sin raíz las derivadas son más sencillas.")],
    [2, duda("dp-sistema", "¿Cómo salen esas ecuaciones?", [
      paso("Calculamos los gradientes.", r`\nabla f = (2x, 2y, 2z),\ \nabla g = (1, 2, 2)`),
    ], "Igualamos con λ.")],
    [3, duda("dp-sustituir", "¿Por qué y = 2x?", [
      paso("Despejamos λ de la primera y sustituimos en la segunda.", r`\lambda = 2x \Rightarrow 2y = 4x`),
    ], "Lo mismo con z.")],
    [4, duda("dp-comprobar", "¿Cómo comprobamos la distancia?", [
      paso("Usamos la fórmula de la distancia de un punto a un plano.", r`\frac{|0 + 0 + 0 - 9|}{\sqrt{1 + 4 + 4}} = 3`),
    ], "Coincide.")],
  ]),
];

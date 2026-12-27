import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de los problemas de examen y de la hoja del cuaderno `cal2-ejercicios` (Tema 2;
 * `ejercicios/uni-calc/IntegralExamen.tsx`). Van detrás de los 20 ejercicios propios, así que el `index` empieza en
 * 20. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";
/** Los ejercicios propios del cuaderno van delante. */
const BASE = 20;

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string): Doubt => ({
  id: `cal2x-${id}`,
  question,
  steps,
  result: { say: result },
});

/** Un ejercicio con una duda en cada paso, en orden (la primera va al paso 1). */
const ejercicio = (local: number, slug: string, doubts: Doubt[]): ExerciseDoubts => ({
  id: `cal2x-${slug}`,
  setId: "cal2-ejercicios",
  index: BASE + local,
  course: COURSE,
  sections: doubts.map((doubt, k) => ({ at: k + 1, doubts: [doubt] })),
});

export const DUDAS_UNI_CAL2_EXAMEN: ExerciseDoubts[] = [
  // ── Cambio de variable, partes y trigonométricas ───────────────────────
  ejercicio(0, "cosh-arctg", [
    duda("ca-tercio", "¿De dónde sale el 1/3?", [
      paso("Derivamos lo que proponemos como primitiva.", r`\left(\operatorname{senh}(3x + 1)\right)' = 3\cosh(3x + 1)`),
      paso("Sobra un 3: lo compensamos dividiendo.", r`\tfrac{1}{3}\cdot 3 = 1`),
    ], "Con funciones de ax + b se divide siempre entre a."),
    duda("ca-cuadrado", "¿Por qué escribimos 2x² como un cuadrado?", [
      paso("Recordamos la primitiva que queremos usar.", r`\int \frac{du}{1 + u^2} = \operatorname{arctg}u`),
      paso("Buscamos u con u² = 2x².", r`u = \sqrt{2}\,x`),
    ], "Así el denominador tiene la forma de la arcotangente."),
    duda("ca-raiz", "¿Por qué dividimos entre √2?", [
      paso("Hacemos el cambio u = √2 x.", r`du = \sqrt{2}\,dx \Rightarrow dx = \frac{du}{\sqrt{2}}`),
      paso("Sacamos la constante fuera de la integral.", r`\frac{1}{\sqrt{2}}\int \frac{du}{1 + u^2}`),
    ], "Es lo mismo que con el 1/3 del apartado a)."),
  ]),
  ejercicio(1, "dos-cambios", [
    duda("dc-ln", "¿Por qué sale el logaritmo del logaritmo?", [
      paso("Tras el cambio nos queda 1/t.", r`\int \frac{dt}{t} = \ln|t|`),
      paso("Deshacemos el cambio con t = ln x.", r`\ln|\ln x|`),
    ], "Pasa siempre que arriba está la derivada de lo de abajo."),
    duda("dc-x4", "¿Cómo vemos que el cambio es t = x⁴?", [
      paso("Escribimos x⁸ como un cuadrado.", r`x^8 = (x^4)^2`),
      paso("Comprobamos que arriba está casi su derivada.", r`(x^4)' = 4x^3`),
    ], "Solo falta el 4, que ponemos fuera como 1/4."),
    duda("dc-arctg", "¿Cómo integramos 1/(2 + t²)?", [
      paso("Sacamos factor común 2 para dejar 1 + algo al cuadrado.", r`\frac{1}{2 + t^2} = \frac{1}{2}\cdot\frac{1}{1 + (t/\sqrt{2})^2}`),
      paso("Integramos la arcotangente, dividiendo entre la derivada de t/√2.", r`\frac{1}{2}\cdot\sqrt{2}\operatorname{arctg}\frac{t}{\sqrt{2}} = \frac{1}{\sqrt{2}}\operatorname{arctg}\frac{t}{\sqrt{2}}`),
    ], "En general, 1/(a² + t²) da (1/a) arctg(t/a)."),
  ]),
  ejercicio(2, "raiz-de-x", [
    duda("rx-dx", "¿Por qué dx = 2t dt?", [
      paso("Despejamos x en función de t.", r`x = t^2`),
      paso("Derivamos a los dos lados.", r`dx = 2t\,dt`),
    ], "Así toda la integral queda en t, sin raíces."),
    duda("rx-division", "¿Cómo dividimos 2t³ + 2t entre t + 1?", [
      paso("Dividimos los polinomios y anotamos cociente y resto.", r`2t^3 + 2t = (t + 1)(2t^2 - 2t + 4) - 4`),
      paso("Repartimos: el resto va sobre t + 1.", r`2t^2 - 2t + 4 - \frac{4}{t + 1}`),
    ], "Siempre que arriba hay más grado, dividimos primero."),
    duda("rx-terminos", "¿Cómo sale cada término?", [
      paso("Integramos las potencias de t.", r`\int 2t^2 = \frac{2t^3}{3},\quad \int 2t = t^2`),
      paso("Integramos el último, que es un logaritmo.", r`\int \frac{4}{1 + t} = 4\ln(1 + t)`),
    ], "No hace falta valor absoluto: t = √x es positivo."),
    duda("rx-deshacer", "¿Por qué t³ es x√x?", [
      paso("Sustituimos t = √x.", r`t^3 = (\sqrt{x})^3`),
      paso("Separamos la potencia.", r`(\sqrt{x})^3 = x\sqrt{x},\quad t^2 = x`),
    ], "Así queda la primitiva en la variable original."),
  ]),
  ejercicio(3, "x-raiz", [
    duda("xr-cambio", "¿Por qué llamamos t a x − 5 y no a la raíz?", [
      paso("Tomamos t = x − 5: la raíz queda como √t.", r`\sqrt{x - 5} = t^{1/2}`),
      paso("Escribimos x en función de t.", r`x = t + 5`),
    ], "Con t = √(x − 5) también sale; así es más corto."),
    duda("xr-reparto", "¿Cómo quedan las dos potencias?", [
      paso("Multiplicamos cada término por t a la 1/2.", r`t\cdot t^{1/2} = t^{3/2},\quad 5\cdot t^{1/2} = 5t^{1/2}`),
      paso("Sumamos los exponentes.", r`1 + \frac{1}{2} = \frac{3}{2}`),
    ], "Ya solo quedan potencias sueltas."),
    duda("xr-potencia", "¿Cómo integramos t a la 3/2?", [
      paso("Subimos el exponente uno.", r`\frac{3}{2} + 1 = \frac{5}{2}`),
      paso("Dividimos entre el nuevo exponente.", r`\int t^{3/2}\,dt = \frac{t^{5/2}}{5/2} = \frac{2}{5}t^{5/2}`),
    ], "Con 5t a la 1/2 sale 5·(2/3), que son 10/3."),
  ]),
  ejercicio(4, "partes-log", [
    duda("pl-eleccion", "¿Por qué derivamos el logaritmo?", [
      paso("Derivamos ln x: queda una potencia.", r`(\ln x)' = \frac{1}{x}`),
      paso("Integramos x⁵, que es fácil.", r`\int x^5\,dx = \frac{x^6}{6}`),
    ], "La integral que queda es solo de potencias."),
    duda("pl-resto", "¿Cómo sale x⁶/36?", [
      paso("Simplificamos el producto.", r`\frac{x^6}{6}\cdot\frac{1}{x} = \frac{x^5}{6}`),
      paso("Integramos la potencia.", r`\int \frac{x^5}{6}\,dx = \frac{x^6}{36}`),
    ], "Se resta, porque la fórmula de partes es u·v menos la integral de v du."),
    duda("pl-raiz", "¿Por qué x a la −1/2 se integra a 2√x?", [
      paso("Subimos el exponente uno.", r`-\frac{1}{2} + 1 = \frac{1}{2}`),
      paso("Dividimos entre 1/2, que es multiplicar por 2.", r`\frac{x^{1/2}}{1/2} = 2\sqrt{x}`),
    ], "Y la integral que queda, de 2/√x, da 4√x."),
  ]),
  ejercicio(5, "cos5-sen9", [
    duda("cs-impar", "¿Por qué apartamos un cos x?", [
      paso("Separamos un coseno: queda un exponente par.", r`\cos^5 x = \cos^4 x\cdot\cos x`),
      paso("Pasamos el par a senos.", r`\cos^4 x = (1 - \operatorname{sen}^2 x)^2`),
    ], "El cos x que apartamos será el dt del cambio t = sen x."),
    duda("cs-desarrollo", "¿Cómo salen las tres potencias?", [
      paso("Desarrollamos el cuadrado.", r`(1 - t^2)^2 = 1 - 2t^2 + t^4`),
      paso("Dividimos cada término entre t⁹.", r`t^{-9} - 2t^{-7} + t^{-5}`),
    ], "Son potencias negativas: se integran igual que las positivas."),
    duda("cs-integrar", "¿Cómo integramos t a la −9?", [
      paso("Subimos el exponente y dividimos.", r`\int t^{-9}\,dt = \frac{t^{-8}}{-8}`),
      paso("Lo escribimos con el seno abajo.", r`-\frac{1}{8\operatorname{sen}^8 x}`),
    ], "Igual con las otras dos: −2t⁻⁶/(−6) y t⁻⁴/(−4)."),
  ]),
  ejercicio(6, "angulo-mitad", [
    duda("am-formulas", "¿De dónde salen las fórmulas del seno y de dx?", [
      paso("Escribimos sen x con el ángulo doble y dividimos entre sen² + cos².", r`\operatorname{sen}x = \frac{2\operatorname{tg}(x/2)}{1 + \operatorname{tg}^2(x/2)}`),
      paso("Despejamos x y derivamos.", r`x = 2\operatorname{arctg}t \Rightarrow dx = \frac{2\,dt}{1 + t^2}`),
    ], "Es el cambio que vale para cualquier racional de senos y cosenos."),
    duda("am-simplificar", "¿Cómo queda el denominador?", [
      paso("Sustituimos y multiplicamos todo por 1 + t².", r`1 + \frac{4t}{1 + t^2} = \frac{1 + t^2 + 4t}{1 + t^2}`),
      paso("Completamos el cuadrado.", r`t^2 + 4t + 1 = (t + 2)^2 - 3`),
    ], "El 1 + t² de dx se va con el de abajo."),
    duda("am-simples", "¿Cómo se integra 2/((t + 2)² − 3)?", [
      paso("Factorizamos la diferencia de cuadrados.", r`(t + 2)^2 - 3 = (t + 2 - \sqrt{3})(t + 2 + \sqrt{3})`),
      paso("Separamos en dos fracciones simples.", r`\frac{2}{(\dots)(\dots)} = \frac{1}{\sqrt{3}}\left(\frac{1}{t + 2 - \sqrt{3}} - \frac{1}{t + 2 + \sqrt{3}}\right)`),
    ], "Cada fracción da un logaritmo y los juntamos en uno."),
  ]),
  ejercicio(7, "producto-cuarta", [
    duda("pc-formula", "¿Qué fórmula pasa el producto a suma?", [
      paso("Sumamos los senos de la suma y la diferencia.", r`\operatorname{sen}(A + B) + \operatorname{sen}(A - B) = 2\operatorname{sen}A\cos B`),
      paso("Ponemos A = 5x y B = 6x.", r`\operatorname{sen}11x + \operatorname{sen}(-x)`),
    ], "El seno es impar: sen(−x) = −sen x."),
    duda("pc-integrar", "¿Por qué sale −cos 11x/22?", [
      paso("Integramos sen 11x dividiendo entre 11.", r`\int \operatorname{sen}11x\,dx = -\frac{\cos 11x}{11}`),
      paso("Multiplicamos por el 1/2 de delante.", r`\frac{1}{2}\cdot\left(-\frac{\cos 11x}{11}\right) = -\frac{\cos 11x}{22}`),
    ], "Con −sen x sale + cos x/2."),
    duda("pc-grado", "¿Cómo bajamos el grado dos veces?", [
      paso("Usamos el ángulo doble en el seno al cuadrado.", r`\operatorname{sen}^2 x = \frac{1 - \cos 2x}{2}`),
      paso("Al elevar al cuadrado aparece cos² 2x, y lo bajamos otra vez.", r`\cos^2 2x = \frac{1 + \cos 4x}{2}`),
    ], "Sumando, el término constante es 1/4 + 1/8 = 3/8."),
    duda("pc-terminos", "¿Cómo integramos cos 4x/8?", [
      paso("Integramos dividiendo entre 4.", r`\int \cos 4x\,dx = \frac{\operatorname{sen}4x}{4}`),
      paso("Multiplicamos por 1/8.", r`\frac{\operatorname{sen}4x}{32}`),
    ], "Igual con cos 2x/2, que da sen 2x/4."),
  ]),

  // ── Racionales ─────────────────────────────────────────────────────────
  ejercicio(8, "cubica-trinomio", [
    duda("ct-division", "¿Cómo sale el resto 2x + 52?", [
      paso("Multiplicamos el cociente por el divisor.", r`(x - 4)(x^2 + 4x + 13) = x^3 - 3x - 52`),
      paso("Restamos al numerador.", r`(x^3 - x) - (x^3 - 3x - 52) = 2x + 52`),
    ], "El resto tiene menos grado que el divisor: ya podemos integrar."),
    duda("ct-separar", "¿Por qué separamos 2x + 4?", [
      paso("Derivamos el denominador.", r`(x^2 + 4x + 13)' = 2x + 4`),
      paso("Separamos lo que sobra, que es una constante.", r`2x + 52 = (2x + 4) + 48`),
    ], "La derivada da el logaritmo y la constante, la arcotangente."),
    duda("ct-arctg", "¿Por qué sale 16 arctg((x + 2)/3)?", [
      paso("Escribimos el denominador como 9 más un cuadrado.", r`(x + 2)^2 + 9 = 3^2 + (x + 2)^2`),
      paso("Aplicamos 1/(a² + u²) → (1/a) arctg(u/a) con a = 3.", r`48\cdot\frac{1}{3}\operatorname{arctg}\frac{x + 2}{3}`),
    ], "48 entre 3 son 16."),
  ]),
  ejercicio(9, "raiz-doble", [
    duda("rd-factor", "¿Cómo factorizamos x⁴ − x²?", [
      paso("Sacamos factor común x².", r`x^4 - x^2 = x^2(x^2 - 1)`),
      paso("Factorizamos la diferencia de cuadrados.", r`x^2 - 1 = (x - 1)(x + 1)`),
    ], "0 es raíz doble: lleva A/x y B/x²."),
    duda("rd-coeficientes", "¿Cómo calculamos B, C y D?", [
      paso("Multiplicamos por el denominador.", r`x^2 + 1 = Ax(x^2 - 1) + B(x^2 - 1) + Cx^2(x + 1) + Dx^2(x - 1)`),
      paso("Damos a x los valores 0, 1 y −1.", r`B = -1,\quad C = 1,\quad D = -1`),
    ], "Para A comparamos los x³: A + C + D = 0, así que A = 0."),
    duda("rd-integrar", "¿Por qué −1/x² da 1/x?", [
      paso("Escribimos −1/x² como potencia.", r`-x^{-2}`),
      paso("Integramos la potencia.", r`\int -x^{-2}\,dx = \frac{-x^{-1}}{-1} = \frac{1}{x}`),
    ], "Los otros dos son logaritmos y se juntan en un cociente."),
  ]),
  ejercicio(10, "dos-cuadraticas", [
    duda("dq-resta", "¿Cómo vemos esa descomposición tan rápida?", [
      paso("Restamos las dos fracciones.", r`\frac{1}{x^2 + 1} - \frac{1}{x^2 + 4} = \frac{3}{(x^2 + 1)(x^2 + 4)}`),
      paso("Dividimos entre 3.", r`\frac{1}{(x^2 + 1)(x^2 + 4)} = \frac{1}{3}\left(\dots\right)`),
    ], "Con (Ax + B) y (Cx + D) sale lo mismo, con más cuentas."),
    duda("dq-cada", "¿Qué da (x + 1)/(x² + 1)?", [
      paso("Separamos x y 1.", r`\frac{x}{x^2 + 1} + \frac{1}{x^2 + 1}`),
      paso("Integramos: un logaritmo y una arcotangente.", r`\frac{1}{2}\ln(x^2 + 1) + \operatorname{arctg}x`),
    ], "Con x² + 4 igual: ½ ln(x² + 4) + ½ arctg(x/2)."),
    duda("dq-juntar", "¿Cómo juntamos los logaritmos?", [
      paso("Multiplicamos por 1/3 los dos de ½.", r`\frac{1}{6}\ln(x^2 + 1) - \frac{1}{6}\ln(x^2 + 4)`),
      paso("Restamos logaritmos como un cociente.", r`\frac{1}{6}\ln\frac{x^2 + 1}{x^2 + 4}`),
    ], "Las arcotangentes quedan con 1/3 y −1/6."),
  ]),
  ejercicio(11, "reduccion", [
    duda("re-partes", "¿Por qué hacemos partes en I con n − 1?", [
      paso("Elegimos u la potencia y dv = dx.", r`u = (x^2 + a^2)^{-(n - 1)},\quad v = x`),
      paso("Derivamos u: el exponente sube a n.", r`du = -(n - 1)(x^2 + a^2)^{-n}\cdot 2x\,dx`),
    ], "Así aparece I con n, la que queremos despejar."),
    duda("re-despejar", "¿Cómo despejamos I con n?", [
      paso("Pasamos los términos de I con n − 1 a un lado.", r`2(n - 1)a^2 I_n = \frac{x}{(x^2 + a^2)^{n - 1}} + (2n - 3)I_{n - 1}`),
      paso("Dividimos entre 2(n − 1)a².", r`I_n = \frac{1}{a^2}\left[\frac{x}{2(n - 1)(\dots)} + \frac{2n - 3}{2n - 2}I_{n - 1}\right]`),
    ], "Es justo la fórmula del enunciado."),
    duda("re-cuadrado", "¿Cómo completamos el cuadrado?", [
      paso("Sumamos y restamos el cuadrado de la mitad de 2.", r`x^2 + 2x + 5 = (x^2 + 2x + 1) + 4`),
      paso("Escribimos el paréntesis como cuadrado.", r`(x + 1)^2 + 2^2`),
    ], "Con u = x + 1, du = dx: la fórmula vale tal cual."),
    duda("re-i2", "¿Cómo sale I con n = 2?", [
      paso("Sustituimos n = 2 y a = 2 en la fórmula.", r`I_2 = \frac{1}{4}\left[\frac{u}{2(u^2 + 4)} + \frac{1}{2}I_1\right]`),
      paso("Ponemos I con n = 1 y multiplicamos.", r`\frac{u}{8(u^2 + 4)} + \frac{1}{8}\cdot\frac{1}{2}\operatorname{arctg}\frac{u}{2}`),
    ], "Cada vez usamos la anterior: es una escalera."),
    duda("re-i3", "¿Cómo sale I con n = 3?", [
      paso("Sustituimos n = 3 y a = 2.", r`I_3 = \frac{1}{4}\left[\frac{u}{4(u^2 + 4)^2} + \frac{3}{4}I_2\right]`),
      paso("Multiplicamos 3/16 por cada término de I con n = 2.", r`\frac{3}{16}\cdot\frac{u}{8(u^2 + 4)} = \frac{3u}{128(u^2 + 4)}`),
    ], "Y 3/16 por 1/16 da 3/256 en la arcotangente."),
  ]),

  // ── Integral definida y teorema fundamental ────────────────────────────
  ejercicio(12, "no-integrable", [
    duda("ni-densos", "¿Por qué en cada trozo hay racionales e irracionales?", [
      paso("Tomamos un intervalo cualquiera, por pequeño que sea.", r`[x_{i - 1};\ x_i],\quad x_{i - 1} < x_i`),
      paso("Usamos que Q y su complementario son densos en R.", r`\exists\ q \in \mathbb{Q},\ \exists\ p \notin \mathbb{Q}\ \text{dentro}`),
    ], "Por eso f toma los valores 1 y 2 en todos los trozos."),
    duda("ni-sumas", "¿Por qué las sumas dan 3 y 6?", [
      paso("Sumamos las longitudes de los trozos.", r`\sum \Delta x_i = 3 - 0 = 3`),
      paso("Multiplicamos por el mínimo y por el máximo.", r`1\cdot 3 = 3,\quad 2\cdot 3 = 6`),
    ], "Da igual la partición: siempre salen 3 y 6."),
    duda("ni-criterio", "¿Por qué eso dice que no es integrable?", [
      paso("Recordamos la condición de integrabilidad.", r`\sup_P s(f, P) = \inf_P S(f, P)`),
      paso("Comparamos aquí los dos valores.", r`3 \ne 6`),
    ], "Las sumas no se juntan al afinar la partición."),
  ]),
  ejercicio(13, "exponencial-definicion", [
    duda("ed-particion", "¿Por qué tomamos el extremo derecho?", [
      paso("Usamos que e^x es creciente: el máximo de cada trozo está a la derecha.", r`M_i = e^{i/n}`),
      paso("Así tenemos la suma superior.", r`S_n = \sum \frac{1}{n}e^{i/n}`),
    ], "Con el extremo izquierdo sale la inferior y el mismo límite."),
    duda("ed-geometrica", "¿Cómo sumamos la geométrica?", [
      paso("Escribimos la razón y el primer término.", r`r = e^{1/n},\quad a_1 = e^{1/n}`),
      paso("Aplicamos la suma de n términos.", r`a_1\frac{r^n - 1}{r - 1} = e^{1/n}\frac{e - 1}{e^{1/n} - 1}`),
    ], "r elevado a n es e elevado a 1, que es e."),
    duda("ed-limite", "¿Por qué (1/n)/(e^(1/n) − 1) tiende a 1?", [
      paso("Llamamos h = 1/n, que tiende a 0.", r`\frac{h}{e^h - 1}`),
      paso("Usamos el infinitésimo equivalente.", r`e^h - 1 \sim h \Rightarrow \frac{h}{e^h - 1} \to 1`),
    ], "Y e^(1/n) tiende a e⁰ = 1."),
  ]),
  ejercicio(14, "ln-uno-mas-x2", [
    duda("lx-partes", "¿Cómo hacemos las partes?", [
      paso("Elegimos u el logaritmo y dv = dx.", r`u = \ln(1 + x^2),\quad du = \frac{2x\,dx}{1 + x^2},\quad v = x`),
      paso("Multiplicamos v por du.", r`x\cdot\frac{2x}{1 + x^2} = \frac{2x^2}{1 + x^2}`),
    ], "En x = 1 el primer término vale ln 2 y en 0 vale 0."),
    duda("lx-arctg", "¿Cómo sale π/2?", [
      paso("Integramos la parte de la arcotangente.", r`\int_0^1 \frac{dx}{1 + x^2} = \operatorname{arctg}1 = \frac{\pi}{4}`),
      paso("Multiplicamos por −2 y sumamos.", r`-2\left(1 - \frac{\pi}{4}\right) = -2 + \frac{\pi}{2}`),
    ], "Por eso I = ln 2 − 2 + π/2."),
    duda("lx-tangente", "¿Por qué la tangente es y = u?", [
      paso("Calculamos el valor y la derivada en 0.", r`f(0) = 0,\quad f'(u) = \frac{1}{1 + u},\ f'(0) = 1`),
      paso("Escribimos la recta tangente.", r`y = f(0) + f'(0)\,u = u`),
    ], "Es el polinomio de Taylor de orden 1."),
    duda("lx-lagrange", "¿Por qué el resto es menor que x⁴/2?", [
      paso("Escribimos el resto de Lagrange de orden 1.", r`R = \frac{f''(c)}{2}u^2 = -\frac{u^2}{2(1 + c)^2}`),
      paso("Acotamos con c ≥ 0 y ponemos u = x².", r`\frac{1}{(1 + c)^2} \le 1 \Rightarrow |R| \le \frac{x^4}{2}`),
    ], "Integramos la cota y sale 1/10; el error real es 0,07."),
    duda("lx-superior", "¿Por qué 4 puntos son 3 trozos?", [
      paso("Contamos los puntos de la partición.", r`0,\ \tfrac{1}{3},\ \tfrac{2}{3},\ 1`),
      paso("Tomamos el máximo de f en cada trozo, en su extremo derecho.", r`f\left(\tfrac{1}{3}\right) = \ln\tfrac{10}{9},\ f\left(\tfrac{2}{3}\right) = \ln\tfrac{13}{9},\ f(1) = \ln 2`),
    ], "La suma superior queda por encima del valor exacto, como debe."),
  ]),
  ejercicio(15, "derivar-integrales", [
    duda("di-formula", "¿Qué regla usamos con los dos límites variables?", [
      paso("Escribimos la integral con una primitiva G.", r`F(x) = G(b(x)) - G(a(x))`),
      paso("Derivamos con la regla de la cadena.", r`F'(x) = f(b(x))\,b'(x) - f(a(x))\,a'(x)`),
    ], "Es el teorema fundamental con la cadena."),
    duda("di-constante", "¿Por qué el límite 1 no aporta nada?", [
      paso("Derivamos el límite de abajo, que es constante.", r`(1)' = 0`),
      paso("Multiplicamos ese término por 0.", r`f(1)\cdot 0 = 0`),
    ], "Solo queda el término del límite de arriba."),
    duda("di-coseno", "¿Por qué cambia el signo en c)?", [
      paso("Derivamos el límite de abajo.", r`\left(\cos(x^2)\right)' = -2x\operatorname{sen}(x^2)`),
      paso("Restamos f en ese límite por su derivada.", r`-\sqrt{\cos x^2}\cdot\left(-2x\operatorname{sen}x^2\right) = +2x\operatorname{sen}(x^2)\sqrt{\cos x^2}`),
    ], "Menos por menos: suma."),
  ]),
  ejercicio(16, "limites-integral", [
    duda("li-infinito", "¿Por qué la integral de arriba va al infinito?", [
      paso("Miramos el integrando para z grande.", r`(\operatorname{arctg}z)^2 \to \frac{\pi^2}{4}`),
      paso("Integramos algo que no tiende a 0 en un intervalo cada vez más largo.", r`\int_0^x \dots \to \infty`),
    ], "Por eso es infinito entre infinito y podemos derivar arriba y abajo."),
    duda("li-modulo", "¿Por qué la raíz de x² es |x|?", [
      paso("Recordamos que la raíz es siempre positiva.", r`\sqrt{x^2} \ge 0`),
      paso("Probamos con un negativo.", r`\sqrt{(-2)^2} = 2 = |-2|`),
    ], "Con x negativo, √(x²) no es x."),
    duda("li-laterales", "¿Cómo salen los dos laterales?", [
      paso("Tomamos x positivo: |x| = x.", r`\frac{2\operatorname{sen}x}{3x} \to \frac{2}{3}`),
      paso("Tomamos x negativo: |x| = −x.", r`\frac{2\operatorname{sen}(-x)}{3x} = -\frac{2\operatorname{sen}x}{3x} \to -\frac{2}{3}`),
    ], "Arriba hay una función par y abajo x³, que es impar."),
  ]),
  ejercicio(17, "integral-simetrica", [
    duda("is-cambio", "¿Cómo vemos el cambio u = s²?", [
      paso("Escribimos s⁴ como un cuadrado.", r`s^4 = (s^2)^2`),
      paso("Comprobamos que arriba está casi la derivada.", r`(s^2)' = 2s`),
    ], "Falta un 2, que ponemos como 1/2."),
    duda("is-barrow", "¿Por qué F(1) = 0?", [
      paso("Aplicamos Barrow entre −1 y 1.", r`\frac{1}{2}\operatorname{arctg}(1^2) - \frac{1}{2}\operatorname{arctg}\left((-1)^2\right)`),
      paso("Restamos dos cosas iguales.", r`\frac{\pi}{8} - \frac{\pi}{8} = 0`),
    ], "El integrando es impar: lo de la izquierda cancela lo de la derecha."),
    duda("is-derivada", "¿Por qué la derivada es cero?", [
      paso("Derivamos con los dos límites.", r`F'(x) = f(x)\cdot 1 - f(-x)\cdot(-1) = f(x) + f(-x)`),
      paso("Usamos que f es impar.", r`f(-x) = -f(x) \Rightarrow F'(x) = 0`),
    ], "Derivada cero en todo R: F es constante, y vale F(0) = 0."),
    duda("is-partes", "¿Cómo salen las dos partes?", [
      paso("Primera: derivamos (x − t)² e integramos e^t.", r`\Big[(x - t)^2e^t\Big]_0^x + 2\int_0^x (x - t)e^t\,dt`),
      paso("Repetimos con (x − t).", r`\Big[(x - t)e^t\Big]_0^x + \int_0^x e^t\,dt = -x + e^x - 1`),
    ], "En t = x los corchetes valen 0; en t = 0 dan x² y x."),
    duda("is-resto", "¿Por qué eso es el resto de Taylor?", [
      paso("Escribimos el polinomio de orden 2 de e^x.", r`P_2(x) = 1 + x + \frac{x^2}{2}`),
      paso("Restamos: el resto es lo que le falta al polinomio.", r`R_2(x) = e^x - P_2(x)`),
    ], "Es la forma integral del resto."),
  ]),
  ejercicio(18, "arctg-maclaurin", [
    duda("am2-partes", "¿Cómo sale −ln 2/2?", [
      paso("Integramos la que queda tras las partes.", r`\int_0^1 \frac{x\,dx}{1 + x^2} = \frac{1}{2}\Big[\ln(1 + x^2)\Big]_0^1`),
      paso("Evaluamos.", r`\frac{1}{2}\ln 2`),
    ], "El primer término es 1·arctg 1 = π/4."),
    duda("am2-polinomio", "¿Por qué el polinomio es x − x³/3?", [
      paso("Escribimos la geométrica de 1/(1 + t²).", r`\frac{1}{1 + t^2} = 1 - t^2 + t^4 - \dots`),
      paso("Integramos de 0 a x.", r`\operatorname{arctg}x = x - \frac{x^3}{3} + \frac{x^5}{5} - \dots`),
    ], "Nos quedamos hasta el término de grado 3."),
    duda("am2-resto", "¿De dónde sale t⁴/(1 + t²)?", [
      paso("Dividimos 1 entre 1 + t² hasta el grado 2.", r`1 = (1 + t^2)(1 - t^2) + t^4`),
      paso("Dividimos todo entre 1 + t².", r`\frac{1}{1 + t^2} = 1 - t^2 + \frac{t^4}{1 + t^2}`),
    ], "Como 1 + t² ≥ 1, la fracción es menor que t⁴."),
    duda("am2-cota", "¿Cómo comprobamos la cota?", [
      paso("Restamos el exacto y el aproximado.", r`0{,}4388 - 0{,}4167 = 0{,}0221`),
      paso("Comparamos con la cota.", r`0{,}0221 \le \frac{1}{30} \approx 0{,}033`),
    ], "La cota se cumple con margen."),
  ]),
  ejercicio(19, "concentracion-promedio", [
    duda("cp-promedio", "¿Por qué dividimos la integral entre 4?", [
      paso("Buscamos la altura de un rectángulo con la misma área.", r`\bar{C}\cdot(4 - 0) = \int_0^4 C(t)\,dt`),
      paso("Despejamos la altura.", r`\bar{C} = \frac{1}{4}\int_0^4 C(t)\,dt`),
    ], "Es el valor promedio de la función."),
    duda("cp-log", "¿Por qué sale 50 y no 100?", [
      paso("Derivamos el denominador.", r`(t^2 + 1)' = 2t`),
      paso("Ponemos el 2 que falta.", r`\frac{100t}{t^2 + 1} = 50\cdot\frac{2t}{t^2 + 1}`),
    ], "Arriba queda la derivada de abajo: un logaritmo."),
    duda("cp-valor", "¿Cuánto vale 12,5 ln 17?", [
      paso("Calculamos el logaritmo.", r`\ln 17 \approx 2{,}833`),
      paso("Multiplicamos.", r`12{,}5\cdot 2{,}833 \approx 35{,}4`),
    ], "Un poco más que los 30 mg/l del umbral."),
  ]),

  // ── Impropias ──────────────────────────────────────────────────────────
  ejercicio(20, "tres-impropias", [
    duda("ti-comparar", "¿Por qué queda por debajo de 1/x²?", [
      paso("Acotamos el paréntesis.", r`1 + e^x > 1`),
      paso("Dividimos entre algo mayor: la fracción queda menor.", r`\frac{1}{x^2(1 + e^x)} < \frac{1}{x^2}`),
    ], "Si la mayor converge, la menor también."),
    duda("ti-equivalente", "¿Cómo vemos que se comporta como 1/√x?", [
      paso("Dividimos la función entre 1/√x.", r`\frac{(x + 1)/x^{3/2}}{1/x^{1/2}} = \frac{x + 1}{x}`),
      paso("Hacemos el límite.", r`\frac{x + 1}{x} \to 1`),
    ], "Límite finito y no nulo: las dos tienen el mismo carácter."),
    duda("ti-seno", "¿Por qué el límite vale 1?", [
      paso("Escribimos el cociente.", r`\frac{x}{x + \operatorname{sen}^2 x} = \frac{1}{1 + \operatorname{sen}^2 x/x}`),
      paso("Usamos que el seno está acotado.", r`0 \le \frac{\operatorname{sen}^2 x}{x} \le \frac{1}{x} \to 0`),
    ], "Y la integral de 1/x hasta el infinito diverge."),
  ]),
  ejercicio(21, "segunda-especie", [
    duda("se-primitiva", "¿Por qué la primitiva es ln|ln x|?", [
      paso("Hacemos t = ln x.", r`dt = \frac{dx}{x}`),
      paso("Integramos 1/t.", r`\int \frac{dt}{t} = \ln|t| = \ln|\ln x|`),
    ], "Cerca de 0, ln x va a −∞ y su valor absoluto a +∞."),
    duda("se-factor", "¿Por qué el problema solo está en x = 1?", [
      paso("Buscamos dónde se anula el denominador en [0; 2].", r`1 - x^2 = 0 \Rightarrow x = 1`),
      paso("Comprobamos que en x = 1 el otro factor vale √2.", r`\sqrt{1 + x} \to \sqrt{2}`),
    ], "Partimos en [0; 1] y [1; 2] y miramos cada trozo."),
    duda("se-exponente", "¿Por qué converge con exponente 1/2?", [
      paso("Integramos la potencia cerca de x = 1.", r`\int_0^1 \frac{dx}{(1 - x)^{1/2}} = \Big[-2\sqrt{1 - x}\Big]_0^1 = 2`),
      paso("Recordamos la regla general.", r`\int_0^1 \frac{dx}{(1 - x)^p}\ \text{converge si}\ p < 1`),
    ], "En la segunda especie es al revés que en el infinito."),
  ]),

  // ── Áreas y volúmenes ──────────────────────────────────────────────────
  ejercicio(22, "area-seno", [
    duda("as-signo", "¿Por qué no integramos de 0 a 2π directamente?", [
      paso("Calculamos la integral de un periodo.", r`\int_0^{2\pi} \operatorname{sen}x\,dx = 0`),
      paso("Vemos que el arco de abajo resta.", r`2 + (-2) = 0`),
    ], "El área cuenta los dos arcos como positivos."),
    duda("as-arco", "¿Por qué cada arco da 2?", [
      paso("Evaluamos −cos x entre 0 y π.", r`-\cos\pi + \cos 0 = 1 + 1`),
      paso("Hacemos lo mismo en el segundo arco con cos x.", r`\cos 2\pi - \cos\pi = 1 + 1`),
    ], "Los dos arcos son iguales y opuestos."),
  ]),
  ejercicio(23, "circulos", [
    duda("ci-corte", "¿Cómo sale x = 3/2?", [
      paso("Despejamos y² en las dos.", r`y^2 = 9 - x^2 = 9 - (x - 3)^2`),
      paso("Desarrollamos y simplificamos.", r`x^2 = x^2 - 6x + 9 \Rightarrow x = \frac{3}{2}`),
    ], "Los dos círculos se cortan en la mitad entre sus centros."),
    duda("ci-cuarto", "¿Por qué el cuarto está a la derecha de 3/2?", [
      paso("Miramos qué círculo limita la zona común a la derecha de 3/2.", r`x \in [\tfrac{3}{2};\ 3]:\ y = \sqrt{9 - x^2}`),
      paso("Usamos que la zona es simétrica respecto de x = 3/2 y del eje x.", r`A = 4\cdot A_{\text{cuarto}}`),
    ], "A la izquierda de 3/2 manda el otro círculo, con la misma forma."),
    duda("ci-cambio", "¿Cómo salen los límites π/6 y π/2?", [
      paso("Despejamos θ en los extremos.", r`3\operatorname{sen}\theta = \tfrac{3}{2} \Rightarrow \theta = \tfrac{\pi}{6};\quad 3\operatorname{sen}\theta = 3 \Rightarrow \theta = \tfrac{\pi}{2}`),
      paso("Integramos con el ángulo doble.", r`36\int_{\pi/6}^{\pi/2} \frac{1 + \cos 2\theta}{2}\,d\theta = 18\left[\theta + \tfrac{\operatorname{sen}2\theta}{2}\right]_{\pi/6}^{\pi/2}`),
    ], "Sale 18(π/3 − √3/4) = 6π − 9√3/2."),
  ]),
  ejercicio(24, "dos-asintotas", [
    duda("da-encima", "¿Cómo vemos qué curva va por encima?", [
      paso("Restamos las dos.", r`f - g = \frac{1 - x}{\sqrt{1 - x^2}}`),
      paso("Miramos el signo en (−1; 1).", r`1 - x > 0,\quad \sqrt{1 - x^2} > 0`),
    ], "La diferencia es positiva: f va por encima."),
    duda("da-impropia", "¿Por qué es impropia?", [
      paso("Vemos que el denominador se anula en los extremos.", r`1 - x^2 = 0 \Rightarrow x = \pm 1`),
      paso("Vemos que las funciones se van al infinito allí.", r`\frac{1}{\sqrt{1 - x^2}} \to +\infty`),
    ], "Por eso el área se calcula con límites."),
    duda("da-primitivas", "¿Por qué la segunda da 0?", [
      paso("Integramos x/√(1 − x²) con u = 1 − x².", r`\int \frac{x\,dx}{\sqrt{1 - x^2}} = -\sqrt{1 - x^2}`),
      paso("Evaluamos en ±1.", r`\sqrt{1 - 1} - \sqrt{1 - 1} = 0`),
    ], "Y el arcoseno va de −π/2 a π/2: da π."),
  ]),
  ejercicio(25, "seno-coseno", [
    duda("sc-corte", "¿Por qué se cortan en π/4?", [
      paso("Igualamos las dos funciones.", r`\operatorname{sen}x = \cos x \Rightarrow \operatorname{tg}x = 1`),
      paso("Buscamos la solución en el intervalo.", r`x = \frac{\pi}{4}`),
    ], "En 0 el coseno vale 1 y el seno 0: el coseno va arriba."),
    duda("sc-area", "¿Cómo sale √2 − 1?", [
      paso("Evaluamos sen x + cos x en π/4.", r`\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2}`),
      paso("Restamos el valor en 0.", r`\sqrt{2} - (0 + 1)`),
    ], "La primitiva de cos − sen es sen + cos."),
    duda("sc-tubos", "¿Por qué tubos y no discos?", [
      paso("Giramos alrededor de OY y la región está dada como función de x.", r`R:\ 0 \le x \le \tfrac{\pi}{4}`),
      paso("Tomamos cada franja vertical: al girar da un tubo.", r`dV = 2\pi x\,(\cos x - \operatorname{sen}x)\,dx`),
    ], "Con discos habría que despejar x en función de y."),
    duda("sc-partes", "¿Cómo hacemos las partes?", [
      paso("Elegimos u = x y dv = (cos x − sen x) dx.", r`v = \operatorname{sen}x + \cos x`),
      paso("Integramos v.", r`\int (\operatorname{sen}x + \cos x)\,dx = -\cos x + \operatorname{sen}x`),
    ], "Se resta: queda x(sen x + cos x) + cos x − sen x."),
  ]),
  ejercicio(26, "catenaria", [
    duda("ca2-discos", "¿Por qué la fórmula de los discos?", [
      paso("Cortamos el sólido en rodajas perpendiculares a OX.", r`dV = \pi y^2\,dx`),
      paso("Ponemos la altura de la curva como radio.", r`y^2 = a^2\cosh^2\frac{x}{a}`),
    ], "Sumamos las rodajas de 0 a b."),
    duda("ca2-grado", "¿De dónde sale la fórmula de cosh²?", [
      paso("Escribimos cosh con exponenciales.", r`\cosh^2 u = \frac{e^{2u} + 2 + e^{-2u}}{4}`),
      paso("Reconocemos cosh 2u.", r`\frac{1}{2} + \frac{\cosh 2u}{2}`),
    ], "Es como la del coseno, sin cambio de signo."),
    duda("ca2-integrar", "¿Por qué aparece a/2 delante del senh?", [
      paso("Integramos cosh(2x/a).", r`\int \cosh\frac{2x}{a}\,dx = \frac{a}{2}\operatorname{senh}\frac{2x}{a}`),
      paso("Evaluamos en 0, donde senh vale 0.", r`\operatorname{senh}0 = 0`),
    ], "Dividimos entre 2/a, la derivada de 2x/a."),
  ]),
  ejercicio(27, "toro", [
    duda("to-cuerda", "¿Por qué la altura es 2√(a² − (x − b)²)?", [
      paso("Despejamos y en la ecuación del círculo.", r`y = \pm\sqrt{a^2 - (x - b)^2}`),
      paso("Restamos la de abajo a la de arriba.", r`\sqrt{\dots} - \left(-\sqrt{\dots}\right) = 2\sqrt{\dots}`),
    ], "Es la cuerda vertical del círculo a la distancia x del eje."),
    duda("to-cambio", "¿Por qué u = x − b?", [
      paso("Centramos el círculo en 0.", r`x = u + b,\quad dx = du`),
      paso("Cambiamos los límites.", r`x = b \pm a \Rightarrow u = \pm a`),
    ], "Así la integral queda simétrica."),
    duda("to-impar", "¿Por qué la parte con u se anula?", [
      paso("Cambiamos u por −u.", r`(-u)\sqrt{a^2 - u^2} = -\,u\sqrt{a^2 - u^2}`),
      paso("Integramos una función impar en un intervalo simétrico.", r`\int_{-a}^{a} \text{impar} = 0`),
    ], "Queda 4πb por el área de medio círculo, πa²/2."),
  ]),
];

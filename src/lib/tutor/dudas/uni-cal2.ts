import type { Doubt, DoubtAnchor, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Cálculo: dudas de alumno de cada ejercicio del cuaderno `cal2-ejercicios` (Tema 2, La integral;
 * `ejercicios/uni-calc/IntegralEjercicios.tsx`). Una entrada por ejercicio, con `index` desde 0 y el paso desde 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const COURSE = "Ingeniería; Cálculo";

const paso = (say: string, tex?: string): DoubtStep => ({ say, ...(tex ? { tex } : {}) });

const duda = (id: string, question: string, steps: DoubtStep[], result: string, resultTex?: string): Doubt => ({
  id: `cal2-${id}`,
  question,
  steps,
  result: { say: result, ...(resultTex ? { tex: resultTex } : {}) },
});

const ejercicio = (index: number, slug: string, sections: [DoubtAnchor, Doubt][]): ExerciseDoubts => ({
  id: `cal2-${slug}`,
  setId: "cal2-ejercicios",
  index,
  course: COURSE,
  sections: sections.reduce<{ at: DoubtAnchor; doubts: Doubt[] }[]>((acc, [at, doubt]) => {
    const same = acc.find((section) => section.at === at);
    if (same) same.doubts.push(doubt);
    else acc.push({ at, doubts: [doubt] });
    return acc;
  }, []),
});

export const DUDAS_UNI_CAL2: ExerciseDoubts[] = [
  // ── Cambio de variable, partes y trigonométricas ───────────────────────
  ejercicio(0, "logaritmo-cubo", [
    [1, duda("logcubo-por-que", "¿Por qué elegimos t = ln x?", [
      paso("Buscamos una función cuya derivada también esté en el integrando.", r`(\ln x)' = \frac{1}{x}`),
      paso("Vemos que el 1/x está multiplicando: hará de dt."),
    ], "Con ese cambio solo queda una potencia de t.")],
    [2, duda("logcubo-dx", "¿Adónde se va el dx?", [
      paso("Juntamos el 1/x con el dx.", r`\frac{dx}{x} = dt`),
    ], "Ya no queda ninguna x suelta en la integral.")],
    [3, duda("logcubo-potencia", "¿Cómo se integra t al cubo?", [
      paso("Sumamos uno al exponente y dividimos entre el nuevo exponente.", r`\int t^n\,dt = \frac{t^{n + 1}}{n + 1}`),
    ], "Con n = 3 sale t⁴/4.")],
    [4, duda("logcubo-deshacer", "¿Por qué volvemos a x?", [
      paso("Recordamos que la pregunta era en x.", r`t = \ln x`),
      paso("Sustituimos t en el resultado."),
    ], "La primitiva tiene que quedar en la variable de partida.")],
  ]),
  ejercicio(1, "raiz-cambio", [
    [1, duda("raiz-elegir", "¿Por qué llamamos t a la raíz?", [
      paso("Queremos que desaparezca la raíz: si t es la raíz, su cuadrado es lo de dentro.", r`t = \sqrt{x + 3}`),
      paso("Despejamos x y derivamos para tener dx.", r`x = t^2 - 3,\ dx = 2t\,dt`),
    ], "Así la integral queda sin raíces.")],
    [2, duda("raiz-producto", "¿Cómo sale el polinomio en t?", [
      paso("Multiplicamos los tres factores.", r`(t^2 - 3)\,t\,2t = 2t^2(t^2 - 3)`),
      paso("Desarrollamos el producto.", r`2t^4 - 6t^2`),
    ], "Queda un polinomio, que se integra término a término.")],
    [3, duda("raiz-integrar", "¿Cómo se integra cada término?", [
      paso("Aplicamos la regla de la potencia a cada sumando.", r`\int 2t^4 = \frac{2t^5}{5},\quad \int 6t^2 = 2t^3`),
    ], "Al final se añade una sola constante c.")],
    [4, duda("raiz-exponente", "¿Por qué salen exponentes 5/2 y 3/2?", [
      paso("Escribimos t como potencia.", r`t = (x + 3)^{1/2}`),
      paso("Elevamos a 5 y a 3.", r`t^5 = (x + 3)^{5/2},\ t^3 = (x + 3)^{3/2}`),
    ], "Son las mismas raíces escritas como potencias.")],
  ]),
  ejercicio(2, "x2-exp", [
    [1, duda("x2exp-u", "¿Por qué tomamos u = x²?", [
      paso("Elegimos como u lo que se simplifica al derivar: el polinomio baja de grado.", r`(x^2)' = 2x`),
      paso("Dejamos como dv la exponencial, que se integra sin cambiar.", r`\int e^x\,dx = e^x`),
    ], "Al revés, el polinomio subiría de grado.")],
    [2, duda("x2exp-formula", "¿De dónde sale la fórmula de partes?", [
      paso("Partimos de la derivada de un producto.", r`(uv)' = u'v + uv'`),
      paso("Integramos y despejamos.", r`\int u\,dv = uv - \int v\,du`),
    ], "Es la regla del producto leída al revés.")],
    [3, duda("x2exp-otra", "¿Por qué hay que repetir partes?", [
      paso("Vemos que aún queda un polinomio de grado 1 por exponencial.", r`2x\,e^x`),
      paso("Aplicamos partes otra vez con u = 2x.", r`2x\,e^x - \int 2e^x\,dx`),
    ], "Tantas veces como el grado del polinomio.")],
    [4, duda("x2exp-signos", "¿Cómo quedan los signos?", [
      paso("Restamos el paréntesis entero.", r`x^2 e^x - (2x\,e^x - 2e^x)`),
      paso("Cambiamos los signos de dentro.", r`x^2 e^x - 2x\,e^x + 2e^x`),
    ], "El último término sale positivo.")],
  ]),
  ejercicio(3, "arctg", [
    [1, duda("arctg-dv", "¿Cómo se usa partes si no hay producto?", [
      paso("Vemos la arcotangente multiplicada por 1.", r`\operatorname{arctg} x \cdot 1`),
      paso("Tomamos dv = dx, que integra a v = x."),
    ], "Es el truco para ln x, arcsen x y arctg x.")],
    [2, duda("arctg-du", "¿Cuál es la derivada de arctg x?", [
      paso("Recordamos la derivada de la arcotangente.", r`(\operatorname{arctg} x)' = \frac{1}{1 + x^2}`),
    ], "Por eso la integral nueva es racional.")],
    [3, duda("arctg-mitad", "¿Por qué aparece 1/2?", [
      paso("Comprobamos que la derivada de 1 + x² es 2x.", r`(1 + x^2)' = 2x`),
      paso("Multiplicamos y dividimos por 2 para tenerla completa.", r`\frac{1}{2}\int \frac{2x}{1 + x^2}\,dx`),
    ], "Queda un logaritmo multiplicado por 1/2.")],
    [4, duda("arctg-absoluto", "¿Por qué no ponemos valor absoluto?", [
      paso("Notamos que 1 + x² es siempre positivo.", r`1 + x^2 > 0`),
    ], "El logaritmo existe sin necesidad de valor absoluto.")],
  ]),
  ejercicio(4, "exp-coseno", [
    [1, duda("expcos-u", "¿Por qué el signo es más?", [
      paso("Derivamos el coseno: sale con signo menos.", r`du = -\operatorname{sen} x\,dx`),
      paso("Restamos la integral de v du: menos por menos da más.", r`-\int e^x(-\operatorname{sen} x)\,dx`),
    ], "Por eso la integral nueva suma.")],
    [2, duda("expcos-vuelve", "¿No estamos dando vueltas?", [
      paso("Observamos que vuelve a salir la integral de partida.", r`\int e^x \cos x\,dx = I`),
      paso("La tratamos como una incógnita."),
    ], "Es una integral cíclica: se resuelve como una ecuación.")],
    [3, duda("expcos-ecuacion", "¿Por qué sale −I?", [
      paso("Sustituimos el segundo resultado en el primero.", r`I = e^x\cos x + e^x\operatorname{sen} x - I`),
    ], "La I de la derecha resta.")],
    [4, duda("expcos-despejar", "¿Cómo despejamos I?", [
      paso("Sumamos I a los dos lados.", r`2I = e^x(\operatorname{sen} x + \cos x)`),
      paso("Dividimos entre 2 y añadimos la constante."),
    ], "La c se pone al final, una sola vez.")],
  ]),
  ejercicio(5, "seno-cuadrado", [
    [1, duda("sen2-formula", "¿De dónde sale la fórmula?", [
      paso("Usamos el coseno del ángulo doble.", r`\cos 2x = 1 - 2\operatorname{sen}^2 x`),
      paso("Despejamos el seno al cuadrado.", r`\operatorname{sen}^2 x = \frac{1 - \cos 2x}{2}`),
    ], "Así se baja el grado de la potencia.")],
    [2, duda("sen2-dos", "¿Por qué sale entre 4?", [
      paso("Integramos cos 2x: el 2 de dentro pide dividir entre 2.", r`\int \cos 2x\,dx = \frac{\operatorname{sen} 2x}{2}`),
      paso("Multiplicamos por el 1/2 que ya había.", r`\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}`),
    ], "Por eso queda sen 2x entre 4.")],
    [3, duda("sen2-barrow", "¿Por qué el seno no aporta nada?", [
      paso("Evaluamos el seno en los dos extremos.", r`\operatorname{sen} 2\pi = 0,\ \operatorname{sen} 0 = 0`),
    ], "Solo queda la parte x/2.")],
  ]),
  // ── Racionales ─────────────────────────────────────────────────────────
  ejercicio(6, "simples-dos", [
    [1, duda("simples-grado", "¿Por qué no hay que dividir?", [
      paso("Comparamos grados: arriba 1 y abajo 2.", r`1 < 2`),
    ], "Con el grado de arriba menor se descompone directamente.")],
    [2, duda("simples-quitar", "¿Cómo se quitan los denominadores?", [
      paso("Multiplicamos los dos lados por (x − 1)(x + 2).", r`(x - 1)(x + 2)`),
      paso("Simplificamos cada fracción simple."),
    ], "A queda por x + 2 y B por x − 1.")],
    [3, duda("simples-valores", "¿Por qué damos esos valores a x?", [
      paso("Sustituimos x = 1: se anula el sumando de B.", r`B\,(1 - 1) = 0`),
      paso("Sustituimos x = −2: se anula el de A.", r`A\,(-2 + 2) = 0`),
    ], "Cada valor deja una sola incógnita.")],
    [4, duda("simples-ln", "¿Por qué salen logaritmos?", [
      paso("Recordamos la primitiva de 1 entre una recta.", r`\int \frac{dx}{x - a} = \ln|x - a|`),
    ], "El 2 y el −1 quedan delante.")],
  ]),
  ejercicio(7, "raiz-doble", [
    [1, duda("doble-dos", "¿Por qué dos fracciones para x = 0?", [
      paso("Notamos que x² es una raíz doble.", r`x^2 = x \cdot x`),
      paso("Ponemos una fracción por cada potencia, de 1 a 2.", r`\frac{A}{x} + \frac{B}{x^2}`),
    ], "Con una sola no se alcanzan todos los numeradores.")],
    [2, duda("doble-multiplicar", "¿Cómo sale la igualdad?", [
      paso("Multiplicamos todo por x²(x + 1).", r`\frac{A}{x} \cdot x^2(x + 1) = A\,x(x + 1)`),
      paso("Hacemos lo mismo con B y con C."),
    ], "Queda una igualdad entre polinomios.")],
    [3, duda("doble-valores", "¿Por qué con x = 0 sale B?", [
      paso("Sustituimos x = 0: se anulan los sumandos de A y C.", r`1 = B\,(0 + 1)`),
      paso("Sustituimos x = −1: se anulan los de A y B.", r`1 = C\,(-1)^2`),
    ], "B = 1 y C = 1.")],
    [4, duda("doble-a", "¿Por qué miramos el coeficiente de x²?", [
      paso("Agotamos las raíces y aún falta A.", r`A`),
      paso("Igualamos los términos en x²: a la izquierda no hay ninguno.", r`0 = A + C`),
    ], "Con C = 1, sale A = −1.")],
    [5, duda("doble-potencia", "¿Por qué B/x² no da logaritmo?", [
      paso("Lo escribimos como potencia.", r`\frac{1}{x^2} = x^{-2}`),
      paso("Integramos la potencia.", r`\frac{x^{-1}}{-1} = -\frac{1}{x}`),
    ], "Solo las de potencia 1 dan logaritmo.")],
  ]),
  ejercicio(8, "sin-raices", [
    [1, duda("sinraiz-cuadrado", "¿Cómo completamos el cuadrado?", [
      paso("Tomamos la mitad del coeficiente de x y lo elevamos.", r`(x + 1)^2 = x^2 + 2x + 1`),
      paso("Añadimos lo que falta hasta 5.", r`5 - 1 = 4`),
    ], "Queda (x + 1)² + 4.")],
    [2, duda("sinraiz-t", "¿Por qué dividimos entre 2?", [
      paso("Queremos sacar el 4 factor común y que quede 1 + t².", r`(x + 1)^2 + 4 = 4\left(\left(\frac{x + 1}{2}\right)^2 + 1\right)`),
    ], "El 2 es la raíz de 4.")],
    [3, duda("sinraiz-fraccion", "¿Cómo sale 1/2?", [
      paso("Sacamos el 4 del denominador y el 2 del dx.", r`\frac{2}{4} = \frac{1}{2}`),
    ], "Queda la integral de 1/(1 + t²) por 1/2.")],
    [4, duda("sinraiz-arctg", "¿Por qué sale la arcotangente?", [
      paso("Recordamos su derivada.", r`(\operatorname{arctg} t)' = \frac{1}{1 + t^2}`),
    ], "Y luego se vuelve a x.")],
  ]),
  // ── Integral definida y teorema fundamental ─────────────────────────────
  ejercicio(9, "riemann-x2", [
    [1, duda("riem-anchura", "¿Por qué la anchura es 1/n?", [
      paso("Dividimos la longitud del intervalo entre el número de trozos.", r`\frac{1 - 0}{n} = \frac{1}{n}`),
    ], "Cada punto es i/n.")],
    [2, duda("riem-derecha", "¿Por qué la altura está a la derecha?", [
      paso("Notamos que x² es creciente en [0; 1].", r`x_{i - 1} < x_i \Rightarrow x_{i - 1}^2 < x_i^2`),
      paso("Tomamos el máximo de cada trozo: es el extremo derecho."),
    ], "Por eso la suma superior usa i/n.")],
    [3, duda("riem-suma", "¿De dónde sale la suma de cuadrados?", [
      paso("Usamos la fórmula de la suma de los n primeros cuadrados.", r`\sum_{i = 1}^{n} i^2 = \frac{n(n + 1)(2n + 1)}{6}`),
    ], "Se demuestra por inducción, como en el Tema 1.")],
    [4, duda("riem-limite", "¿Por qué el límite es 2/6?", [
      paso("Desarrollamos el numerador.", r`(n + 1)(2n + 1) = 2n^2 + 3n + 1`),
      paso("Comparamos los términos de mayor grado arriba y abajo.", r`\frac{2n^2}{6n^2}`),
    ], "Vale 1/3, como da Barrow.")],
  ]),
  ejercicio(10, "promedio-raiz", [
    [1, duda("prom-potencia", "¿Cómo se integra la raíz?", [
      paso("Escribimos la raíz como potencia.", r`\sqrt{x} = x^{1/2}`),
      paso("Sumamos uno al exponente y dividimos.", r`\frac{x^{3/2}}{3/2} = \frac{2}{3}x^{3/2}`),
    ], "4 elevado a 3/2 es 8.")],
    [2, duda("prom-dividir", "¿Por qué dividimos entre 4?", [
      paso("Recordamos que la media es el área entre la base.", r`\bar f = \frac{1}{b - a}\int_a^b f`),
    ], "La base es 4 − 0.")],
    [3, duda("prom-c", "¿Está c dentro del intervalo?", [
      paso("Comprobamos que 16/9 está entre 0 y 4.", r`0 < \frac{16}{9} < 4`),
    ], "Por eso es el punto del teorema.")],
  ]),
  ejercicio(11, "derivar-integral", [
    [1, duda("derint-cadena", "¿Por qué la regla de la cadena?", [
      paso("Vemos que F es la función integral compuesta con x².", r`F(x) = G(x^2),\ G(u) = \int_1^u \ln t\,dt`),
      paso("Derivamos la composición.", r`F'(x) = G'(x^2) \cdot 2x`),
    ], "Y G′ es la función de dentro.")],
    [2, duda("derint-limite", "¿Por qué no influye el límite de abajo?", [
      paso("Notamos que el 1 es constante: su variación no depende de x.", r`\frac{d}{dx}\,1 = 0`),
    ], "Solo el límite que depende de x aporta.")],
    [3, duda("derint-log", "¿Cómo se simplifica el logaritmo?", [
      paso("Bajamos el exponente.", r`\ln(x^2) = 2\ln x`),
      paso("Multiplicamos por 2x.", r`2\ln x \cdot 2x = 4x\ln x`),
    ], "Vale porque x > 0.")],
  ]),
  ejercicio(12, "limite-integral", [
    [1, duda("limint-cero", "¿Por qué la integral tiende a 0?", [
      paso("Hacemos tender x a 0: el intervalo de 0 a x se cierra.", r`\int_0^0 f = 0`),
    ], "Y abajo x³ también tiende a 0.")],
    [2, duda("limint-derivar", "¿Cómo derivamos la integral de arriba?", [
      paso("Aplicamos el teorema fundamental: la derivada es la función en x.", r`\frac{d}{dx}\int_0^x \operatorname{sen}(t^2)\,dt = \operatorname{sen}(x^2)`),
      paso("Derivamos el denominador.", r`(x^3)' = 3x^2`),
    ], "Queda un límite más sencillo.")],
    [3, duda("limint-equivalente", "¿Por qué podemos cambiar el seno?", [
      paso("Usamos que el seno de algo pequeño se parece a ese algo.", r`\operatorname{sen} u \sim u\ \text{si}\ u \to 0`),
      paso("Aplicamos con u = x²."),
    ], "Las x² se cancelan y queda 1/3.")],
  ]),
  // ── Impropias ──────────────────────────────────────────────────────────
  ejercicio(13, "impropia-partes", [
    [1, duda("imppar-especie", "¿Por qué es de primera especie?", [
      paso("Notamos que el intervalo no está acotado.", r`[0;\,+\infty)`),
      paso("Comprobamos que la función es continua: no hay asíntotas."),
    ], "Por eso basta un límite en t.")],
    [2, duda("imppar-partes", "¿Cómo sale la primitiva?", [
      paso("Tomamos u = x y dv = e elevado a −x.", r`du = dx,\ v = -e^{-x}`),
      paso("Aplicamos partes.", r`-x\,e^{-x} + \int e^{-x}\,dx = -x\,e^{-x} - e^{-x}`),
    ], "Se agrupa sacando −e elevado a −x.")],
    [3, duda("imppar-barrow", "¿Cómo sale 1 − e⁻ᵗ(t + 1)?", [
      paso("Evaluamos en t y en 0 y restamos.", r`-e^{-t}(t + 1) - \left(-e^{0}(0 + 1)\right)`),
    ], "El de 0 vale −1, que al restar da +1.")],
    [4, duda("imppar-limite", "¿Por qué el cociente tiende a 0?", [
      paso("Comparamos crecimientos: la exponencial gana a cualquier polinomio.", r`\frac{t + 1}{e^t} \to 0`),
      paso("Si queremos, aplicamos L'Hôpital.", r`\frac{1}{e^t} \to 0`),
    ], "El límite es 1: converge.")],
  ]),
  ejercicio(14, "comparacion", [
    [1, duda("comp-positiva", "¿Por qué hace falta que sea positiva?", [
      paso("Recordamos que el criterio compara áreas.", r`f \ge 0`),
      paso("Evitamos así las compensaciones entre partes de distinto signo."),
    ], "En [1; +∞) numerador y denominador son positivos.")],
    [2, duda("comp-alpha", "¿Cómo elegimos α?", [
      paso("Miramos los grados: abajo 3 y arriba 1.", r`\frac{x}{x^3} = \frac{1}{x^2}`),
    ], "Se comporta como 1/x².")],
    [3, duda("comp-limite", "¿Cómo sale K = 1?", [
      paso("Multiplicamos por x² y comparamos términos de mayor grado.", r`\frac{x^3 + 2x^2}{x^3 + x} \to \frac{x^3}{x^3} = 1`),
    ], "K es un número distinto de 0.")],
    [4, duda("comp-conclusion", "¿Por qué converge?", [
      paso("Recordamos el carácter de 1/x^α en el infinito.", r`\int_1^{+\infty} \frac{dx}{x^{\alpha}}\ \text{converge si}\ \alpha > 1`),
    ], "Con α = 2 converge, y la nuestra también.")],
  ]),
  ejercicio(15, "logaritmo-cero", [
    [1, duda("log0-especie", "¿Por qué es impropia si el intervalo es acotado?", [
      paso("Vemos que la función no está acotada cerca de 0.", r`\ln x \to -\infty`),
    ], "Es de segunda especie.")],
    [2, duda("log0-limite", "¿Por qué empezamos en t?", [
      paso("Evitamos el punto problemático integrando desde un t positivo.", r`0 < t < 1`),
      paso("Luego acercamos t a 0."),
    ], "Así Barrow se aplica sin problema.")],
    [3, duda("log0-partes", "¿Cómo sale x ln x − x?", [
      paso("Tomamos u = ln x y dv = dx.", r`\int \ln x\,dx = x\ln x - \int x \cdot \frac{1}{x}\,dx`),
      paso("Integramos lo que queda, que es 1.", r`x\ln x - x`),
    ], "En 1 vale −1.")],
    [4, duda("log0-tlnt", "¿Por qué t ln t tiende a 0?", [
      paso("Lo escribimos como cociente.", r`t\ln t = \frac{\ln t}{1/t}`),
      paso("Aplicamos L'Hôpital.", r`\frac{1/t}{-1/t^2} = -t \to 0`),
    ], "La integral converge y vale −1.")],
  ]),
  ejercicio(16, "gamma", [
    [1, duda("gamma-cambio", "¿Por qué cambiamos t = 2x?", [
      paso("Queremos que la exponencial sea e elevado a −t, como en la Gamma.", r`e^{-2x} = e^{-t}`),
    ], "Despejamos x y dx en función de t.")],
    [2, duda("gamma-16", "¿Cómo sale 1/32?", [
      paso("Elevamos t/2 a la cuarta.", r`\left(\frac{t}{2}\right)^4 = \frac{t^4}{16}`),
      paso("Multiplicamos por el 1/2 del dx.", r`\frac{1}{16} \cdot \frac{1}{2} = \frac{1}{32}`),
    ], "Los límites no cambian: 2 · 0 = 0 y 2x sigue hasta infinito.")],
    [3, duda("gamma-p", "¿Por qué p = 5?", [
      paso("Comparamos con la definición: el exponente es p − 1.", r`p - 1 = 4`),
    ], "Por eso es Γ(5).")],
    [4, duda("gamma-factorial", "¿Por qué Γ(5) = 4!?", [
      paso("Usamos que Γ(p + 1) = p Γ(p) y Γ(1) = 1.", r`\Gamma(5) = 4 \cdot 3 \cdot 2 \cdot 1 \cdot \Gamma(1)`),
    ], "Vale 24.")],
  ]),
  // ── Áreas y volúmenes ──────────────────────────────────────────────────
  ejercicio(17, "area-parabola", [
    [1, duda("area-cortes", "¿Por qué buscamos los cortes?", [
      paso("Vemos que la región está encerrada entre las dos curvas.", r`x^2 = 2x`),
      paso("Sacamos factor común x.", r`x\,(x - 2) = 0`),
    ], "Los cortes 0 y 2 son los límites.")],
    [2, duda("area-arriba", "¿Por qué miramos en x = 1?", [
      paso("Elegimos un punto entre los cortes: en todo el trozo la misma curva está arriba.", r`2 \cdot 1 > 1^2`),
    ], "La recta va por encima.")],
    [3, duda("area-barrow", "¿Cómo sale 4/3?", [
      paso("Evaluamos la primitiva en 2.", r`2^2 - \frac{2^3}{3} = 4 - \frac{8}{3}`),
      paso("Restamos el valor en 0, que es 0.", r`\frac{12 - 8}{3} = \frac{4}{3}`),
    ], "Sale positivo porque restamos la de abajo a la de arriba.")],
  ]),
  ejercicio(18, "volumen-raiz", [
    [1, duda("volr-discos", "¿Por qué discos?", [
      paso("Notamos que giramos alrededor de OX: cada corte vertical es un círculo.", r`\pi\,f(x)^2`),
    ], "El radio es la altura de la curva.")],
    [2, duda("volr-cuadrado", "¿Por qué queda x?", [
      paso("Elevamos la raíz al cuadrado.", r`(\sqrt{x})^2 = x`),
    ], "Para x ≥ 0 se cancela.")],
    [3, duda("volr-barrow", "¿Cómo sale 8π?", [
      paso("Evaluamos x²/2 en 4.", r`\frac{16}{2} = 8`),
    ], "Se deja con π.")],
  ]),
  ejercicio(19, "volumen-tubos", [
    [1, duda("volt-corte", "¿Por qué la región termina en x = 2?", [
      paso("Buscamos donde la parábola corta al eje x.", r`4 - x^2 = 0 \Rightarrow x = 2`),
    ], "Con x ≥ 0, la región va de 0 a 2.")],
    [2, duda("volt-tubo", "¿Por qué 2π x f(x)?", [
      paso("Abrimos el tubo: queda casi una lámina.", r`2\pi x \cdot f(x) \cdot dx`),
      paso("Multiplicamos la circunferencia por la altura y el grosor."),
    ], "Se suman todos los tubos con la integral.")],
    [3, duda("volt-producto", "¿Cómo sale 4x − x³?", [
      paso("Multiplicamos x por la parábola.", r`x\,(4 - x^2) = 4x - x^3`),
      paso("Integramos cada término.", r`2x^2 - \frac{x^4}{4}`),
    ], "Ya se puede aplicar Barrow.")],
    [4, duda("volt-barrow", "¿Cómo sale 8 − 4?", [
      paso("Evaluamos en 2.", r`2 \cdot 4 - \frac{16}{4} = 8 - 4`),
    ], "Por 2π da 8π.")],
  ]),
];

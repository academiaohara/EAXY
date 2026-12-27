import type { EjExtra } from "./ejercicios";

const r = String.raw;
const e = (set: string, lesson: number, level: EjExtra["level"], kind: string, title: string, statement: string, steps: EjExtra["steps"], answer: string, answerTex: string): EjExtra => ({ set, lesson, level, kind, title, statement, steps, answer, answerTex });

export const EJ_NUM: EjExtra[] = [
  e("num1-ejercicios", 6, "medio", "Formato IEEE", "Escribir 6,5 en precisión simple", "Escribe $6{,}5$ en formato IEEE de precisión simple (sesgo 127, mantisa de 23 bits).", [
    [r`6{,}5 = 110{,}1_{2} = 1{,}101 \cdot 2^{2}`, "Pasamos a binario normalizado.", "¿Cómo paso 0,5 a binario?", "Lo escribimos como 2 elevado a −1.", "Es la primera cifra tras la coma."],
    [r`e = 2 + 127 = 129 = 10000001_{2}`, "Sumamos el sesgo.", "¿Por qué 127?", "Usamos el sesgo de la precisión simple.", "En doble sería 1023."],
    [r`s = 0; \quad m = 10100000000000000000000`, "Signo positivo y mantisa sin el 1 inicial.", "¿Dónde está el primer 1?", "No lo guardamos: se sobreentiende.", "Así ganamos un bit."],
  ], "0 | 10000001 | 101 y ceros", r`0 \mid 10000001 \mid 101\,0\ldots 0`),
  e("num1-ejercicios", 7, "basico", "Horner", "Evaluar con Horner", "Evalúa $p(x) = x^4 - 2x^2 + 3x - 1$ en $x = 2$ con Horner y cuenta las operaciones.", [
    [r`(1,\ 0,\ -2,\ 3,\ -1)`, "Anotamos los coeficientes, con el 0 de x³.", "¿Por qué hay un 0?", "Incluimos el grado que falta.", "Sin él la tabla se desplaza."],
    [r`b = 1,\ 2,\ 2,\ 7,\ 13`, "Multiplicamos por 2 y sumamos.", "¿Cómo sale el 7?", "Hacemos 3 más 2 por 2.", "Cada paso usa el anterior."],
    [r`p(2) = 13; \quad 4 \ \text{productos y} \ 4 \ \text{sumas}`, "El último es el valor.", "¿Cómo lo compruebo?", "Sustituimos: 16 − 8 + 6 − 1.", "También da 13."],
  ], "p(2) = 13", r`p(2) = 13`),
  e("num3-ejercicios", 9, "medio", "Coste y pivote", "Pivote escalado en 2 por 2", "Resuelve $2x + 100y = 102$, $x + y = 2$ eligiendo el pivote escalado.", [
    [r`s_1 = 100, \ s_2 = 1; \quad \dfrac{2}{100} < \dfrac{1}{1}`, "Calculamos las escalas y los cocientes.", "¿Qué es s?", "Tomamos el mayor valor absoluto de cada fila.", "Mide el tamaño de la fila."],
    [r`\text{pivote: fila 2}; \quad 98 y = 98`, "Intercambiamos y eliminamos x.", "¿Qué multiplicador uso?", "Dividimos 2 entre 1.", "Restamos dos veces la fila del pivote."],
    [r`y = 1, \ x = 1`, "Sustituimos hacia atrás.", "¿Está bien?", "Comprobamos en la primera ecuación: 2 + 100.", "Da 102."],
  ], "x = 1; y = 1", r`x = 1, \ y = 1`),
  e("num3-ejercicios", 10, "medio", "Convolución", "Montar y aplicar la matriz", "Escribe la matriz de la convolución con $h = (1, 2)$ para señales de 3 datos y calcula la salida de $x = (1, 0, -1)$.", [
    [r`H = \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}`, "Bajamos el filtro en diagonal.", "¿Por qué 4 filas?", "Sumamos 3 y 2 y restamos 1.", "Hay cuatro posiciones con solape."],
    [r`y = H x = (1,\ 2,\ -1,\ -2)`, "Multiplicamos.", "¿Cómo sale el −1?", "Hacemos 0 por 2 más −1 por 1.", "Es la tercera fila."],
  ], "y = (1; 2; −1; −2)", r`y = (1,\ 2,\ -1,\ -2)`),
  e("num4-ejercicios", 11, "reto", "Spline", "Spline natural de tres puntos", "Halla el spline cúbico natural por $(0,0)$, $(1,1)$, $(2,0)$ y evalúa en $0{,}5$.", [
    [r`M_0 = M_2 = 0; \quad 4 M_1 = 6 (0 - 2 + 0) \Rightarrow M_1 = -3`, "Planteamos el nodo interior.", "¿Por qué hay un 6?", "Lo ponemos porque relaciona curvaturas y segundas diferencias.", "Con h = 1 no hay nada más."],
    [r`S_0(x) = \dfrac{3}{2} x - \dfrac{1}{2} x^3`, "Escribimos el primer trozo.", "¿De dónde sale 3/2?", "Calculamos b como 1 menos h por M₁ entre 6.", "Da 1,5."],
    [r`S(0{,}5) = 0{,}75 - 0{,}0625 = 0{,}6875`, "Evaluamos.", "¿Qué trozo uso?", "Miramos dónde cae 0,5: en el primero.", "El segundo es simétrico."],
  ], "S(0,5) = 0,6875", r`S(0{,}5) = 0{,}6875`),
  e("num5-ejercicios", 8, "medio", "Richardson", "Mejorar dos trapecios", "El trapecio compuesto da $T(1) = 0{,}75$ y $T(0{,}5) = 0{,}708$ para una integral. Extrapola.", [
    [r`p = 2`, "Identificamos el orden.", "¿Por qué 2?", "Recordamos que el error del trapecio va con h².", "De ahí el factor 4."],
    [r`R = \dfrac{4 \cdot 0{,}708 - 0{,}75}{3} = 0{,}694`, "Combinamos.", "¿Cuál es el fino?", "Multiplicamos por 4 el de paso 0,5.", "Es el más preciso."],
    [r`E \approx \dfrac{0{,}708 - 0{,}75}{3} = -0{,}014`, "Estimamos el error del fino.", "¿Qué indica el signo?", "Vemos que el fino se pasaba por arriba.", "R lo corrige."],
  ], "R = 0,694", r`R = 0{,}694`),
  e("num5-ejercicios", 9, "medio", "Gauss", "Integrar x⁴ con tres nodos", "Calcula $\\int_{-1}^{1} x^4\\,dx$ con Gauss de 3 nodos.", [
    [r`x_i = \pm \sqrt{3/5},\ 0; \quad x_i^4 = \dfrac{9}{25},\ 0`, "Evaluamos en los nodos.", "¿Cuánto es la raíz a la cuarta?", "Elevamos 3/5 al cuadrado.", "Da 9/25."],
    [r`I = 2 \cdot \dfrac{5}{9} \cdot \dfrac{9}{25} = \dfrac{2}{5}`, "Sumamos con los pesos.", "¿Es exacto?", "Comparamos con la integral: 2/5.", "Grado 4 entra."],
  ], "2/5", r`\dfrac{2}{5}`),
  e("num6-ejercicios", 6, "medio", "Contorno", "Dos nodos interiores", "Resuelve $y'' = 6x$, $y(0) = 0$, $y(1) = 1$ con $h = 1/3$.", [
    [r`y_0 - 2 y_1 + y_2 = \dfrac{2}{9}`, "Ecuación en x = 1/3.", "¿De dónde sale 2/9?", "Multiplicamos h² por 6x.", "Es 1/9 por 2."],
    [r`y_1 - 2 y_2 + 1 = \dfrac{4}{9}`, "Ecuación en x = 2/3.", "¿Dónde va el borde?", "Ponemos y₃ = 1.", "Es dato."],
    [r`y_1 = \dfrac{1}{27}, \ y_2 = \dfrac{8}{27}`, "Resolvemos el sistema.", "¿Es casualidad?", "Comparamos con x³, la solución exacta.", "Las diferencias son exactas en cúbicas."],
  ], "1/27 y 8/27", r`y_1 = \dfrac{1}{27}, \ y_2 = \dfrac{8}{27}`),
  e("num6-ejercicios", 7, "basico", "Implícito", "Dos pasos implícitos", "Aplica Euler implícito a $y' = -4y$, $y(0) = 1$, con $h = 0{,}5$ hasta $t = 1$.", [
    [r`y_{n+1} = y_n - 2 y_{n+1} \Rightarrow y_{n+1} = \dfrac{y_n}{3}`, "Planteamos y despejamos.", "¿Por qué divido entre 3?", "Juntamos los términos con la incógnita.", "Queda 3 veces."],
    [r`y_1 = \dfrac{1}{3}, \ y_2 = \dfrac{1}{9}`, "Damos dos pasos.", "¿Qué haría el explícito?", "Multiplicaríamos por −1 en cada paso.", "Oscilaría sin decaer."],
  ], "y(1) ≈ 1/9", r`y(1) \approx \dfrac{1}{9}`),
  e("num6-ejercicios", 8, "medio", "Runge-Kutta 4", "Un paso de orden 4", "Da un paso de RK4 a $y' = y$, $y(0) = 1$, con $h = 1$.", [
    [r`k_1 = 1, \ k_2 = 1{,}5`, "Pendientes del inicio y primera de la mitad.", "¿Cómo sale 1,5?", "Avanzamos medio paso con k₁.", "El valor de prueba es 1,5."],
    [r`k_3 = 1{,}75, \ k_4 = 2{,}75`, "Segunda de la mitad y final.", "¿Qué uso para k₄?", "Damos el paso entero con k₃.", "1 más 1,75."],
    [r`y_1 = 1 + \dfrac{1 + 3 + 3{,}5 + 2{,}75}{6} \approx 2{,}708`, "Media ponderada.", "¿Cuánto falla?", "Comparamos con e ≈ 2,718.", "Una centésima."],
  ], "≈ 2,708", r`y_1 \approx 2{,}708`),
];

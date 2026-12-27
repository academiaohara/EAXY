import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_NUM } from "@/components/lesson/notebook/uni-extra/ej-num";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Métodos Numéricos";
const r = String.raw;
/** [pregunta, frase, cuenta ("" si no hay), conclusión] */
type D = [string, string, string, string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `unum4-${slug}`, setId: "num4-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, say, tex, result], k) => {
    const step: DoubtStep = { say, ...(tex ? { tex } : {}) };
    const doubt: Doubt = { id: `unum4-${slug}-${k + 1}`, question, steps: [step], result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_NUM4: ExerciseDoubts[] = [
  ejercicio(0, "gravedad", [
    ["¿Por qué no ajustamos una parábola completa?", "La ley física nos da la forma: sin término constante ni lineal.", r`h = \tfrac{1}{2} g t^2`, "Solo queda g por determinar."],
    ["¿Puedo usar t² en vez de t²/2?", "Si usamos t², el coeficiente que sale es g/2.", r`h = c\,t^2 ; \quad g = 2c`, "Vale, pero hay que multiplicar por 2 al final."],
    ["¿Por qué se suman los cuadrados?", "Con una sola columna, hacemos el producto de la columna por sí misma.", r`X^T X = \sum \varphi_i^2`, "Es un número, no una matriz."],
    ["¿Qué multiplico con qué?", "Emparejamos cada tiempo con su altura, en orden.", r`\varphi(0{,}45) \cdot 1`, "Cada dato entra con su propia pareja."],
    ["¿Por qué no despejo g con un solo dato?", "Cada caída nos daría un valor distinto.", r`g = \dfrac{2 h_i}{t_i^2}`, "Mínimos cuadrados usa los tres a la vez."],
  ]),
  ejercicio(1, "parabolas", [
    ["¿Cómo sé que el error va a ser 0?", "Con tres incógnitas y tres puntos, podemos cumplir las tres ecuaciones.", "", "No queda ningún residuo."],
    ["¿Puedo usar las ecuaciones normales?", "Sí, y llegamos a lo mismo con más cuentas.", r`X^T X a = X^T y`, "Si X es cuadrada e invertible, equivale a X a = y."],
    ["¿Cómo resuelvo ese sistema?", "Restamos el doble de la primera a la segunda.", r`2 a_2 = 44 + 12 = 56`, "Sale a₂ y después a₁."],
    ["¿Por qué x⁴ abajo?", "La función del modelo es x², y sumamos su cuadrado.", r`\varphi^2 = (x^2)^2 = x^4`, "Arriba va la función por el dato."],
    ["¿Qué es el error cuadrático total?", "Nos pide la suma de los tres residuos al cuadrado.", "", "No se divide entre el número de datos."],
    ["¿Por qué sale tan grande?", "Obligamos a la curva a pasar por el origen y el dato en 0 vale 6.", "", "El modelo a x² se ajusta mal a estos puntos."],
  ]),
  ejercicio(2, "seno", [
    ["¿Dónde está el coseno en X?", "El coseno son los datos: lo ponemos en y.", "", "En X solo van las funciones del modelo."],
    ["¿De dónde salen 3 y 1,5?", "Sumamos tres unos y los senos al cuadrado.", r`0 + 0{,}5 + 1 = 1{,}5`, "Son las esquinas de la diagonal."],
    ["¿Por qué sale 0,5 abajo?", "Multiplicamos cada seno por su coseno.", r`0 \cdot 1 + 0{,}70711 \cdot 0{,}70711 + 1 \cdot 0 = 0{,}5`, "Solo cuenta el dato central."],
    ["¿Y si el determinante fuera 0?", "Las columnas serían proporcionales y no podríamos separar A de B.", "", "Aquí no pasa: el seno cambia de un dato a otro."],
    ["¿Por qué esas columnas en Cramer?", "Para A cambiamos la primera columna por el lado derecho.", "", "Para B haremos lo mismo con la segunda."],
    ["¿Es raro que B salga negativo?", "El coseno baja cuando el seno sube, y lo vemos en el signo.", "", "Es lo esperable."],
  ]),
  ejercicio(3, "racional", [
    ["¿Por qué no uso logaritmos?", "Con una suma en el denominador no conseguimos separar b.", "", "Multiplicar en cruz sí lo separa."],
    ["¿Puede x' contener y?", "En los datos conocemos x e y, así que calculamos x·y sin problema.", r`x' = x\,y`, "Es un dato más transformado."],
    ["¿Por qué uno vale 0?", "Multiplicamos x = 0 por su valor y.", r`0 \cdot 1{,}5 = 0`, "Ese punto da directamente a'."],
    ["¿Hace falta la fórmula de la regresión?", "La podemos usar, pero con dos puntos da la recta que los une.", "", "El ajuste es exacto."],
    ["¿Por qué el signo menos?", "Igualamos la pendiente a −1/b y despejamos.", r`-0{,}5 = -\dfrac{1}{b}`, "Los dos signos se anulan."],
    ["¿Cómo lo compruebo?", "Sustituimos los dos datos en la función.", r`\dfrac{3}{0+2} = 1{,}5 ; \quad \dfrac{3}{-1+2} = 3`, "Coinciden: está bien."],
  ]),
  ejercicio(4, "exponencial", [
    ["¿Qué son las incógnitas aquí?", "Las x y las y son datos: buscamos a y b.", "", "Por eso derivamos respecto de ellas."],
    ["¿De dónde sale el paréntesis?", "Aplicamos la regla de la cadena al cuadrado.", r`2 (a x e^{-bx} - y) \cdot x e^{-bx}`, "El 2 se quita porque igualamos a 0."],
    ["¿Por qué aparece x²?", "Al derivar la exponencial respecto de b, nos baja un −x más.", r`\dfrac{\partial}{\partial b}(a x e^{-bx}) = -a x^2 e^{-bx}`, "Olvidarlo es el fallo típico."],
    ["¿Por qué divido entre x?", "Así nos queda la exponencial sola para tomar logaritmos.", r`\dfrac{y}{x} = a e^{-bx}`, "Después sale una recta."],
    ["¿Logaritmo neperiano o decimal?", "Usamos ln porque el modelo lleva el número e.", "", "Con ln se cancelan directamente."],
    ["¿Qué es m?", "Contamos los datos: tenemos tres.", r`\bar x = 2 ; \quad \sum x_i^2 = 14`, "Entra en las dos partes del cociente."],
    ["¿Por qué no es a = 0,69?", "A es ln a: deshacemos el logaritmo con la exponencial.", r`a = e^{0{,}6907}`, "Y b es la pendiente cambiada de signo."],
  ]),
  ejercicio(5, "base", [
    ["¿Por qué sale 8/π²?", "Invertimos el denominador.", r`\dfrac{1}{\pi^2/8} = \dfrac{8}{\pi^2}`, "Se puede dejar así."],
    ["¿Por qué es negativa?", "Restamos hacia los dos lados y un factor del denominador es negativo.", "", "Con el signo delante vale 1 en x = 0."],
    ["¿Puedo usar la simetría?", "Cambiamos x por −x en la primera y sale la tercera.", "", "Sirve para comprobar."],
    ["¿Hay que desarrollar p₂?", "Si no lo piden, lo dejamos en la base.", "", "Ya es el polinomio."],
    ["¿Puedo usar un M₃ menor?", "En este intervalo el seno no pasa de 0,708, así que también nos valdría.", "", "Con 1 la cota es válida, algo más amplia."],
    ["¿Por qué hay valor absoluto?", "La cota mide el tamaño del error y quitamos el signo.", "", "Solo el último factor era negativo."],
    ["¿El error real es ese?", "No: calculamos un techo que el error no supera.", "", "El real es bastante menor."],
  ]),
  ejercicio(6, "tres-nodos", [
    ["¿De dónde sale 1 − 4x²?", "Multiplicamos (x + 0,5)(x − 0,5) y dividimos entre −0,25.", r`\dfrac{x^2 - 0{,}25}{-0{,}25}`, "Es la pieza central."],
    ["¿Por qué puedo agrupar?", "Los dos datos extremos valen cos 0,5.", r`\ell_0 + \ell_2 = 4x^2`, "Los sumamos de una vez."],
    ["¿Grados o radianes?", "Trabajamos en radianes.", r`\cos 0{,}5 \approx 0{,}87758`, "En grados saldría otra cosa."],
    ["¿Por qué no pongo M₃ = 1?", "Podríamos, pero nos daría una cota el doble de grande.", r`\text{sen}\, 0{,}5 \approx 0{,}48`, "Mejor la ajustada, justificándola."],
    ["¿Qué son las cifras de mantisa?", "Escribimos el número como 0,… por una potencia de 10, con la primera cifra decimal distinta de 0.", r`0{,}38 \cdot 10^{-2}`, "Las cifras tras la coma son la mantisa: aquí, 3 y 8."],
    ["¿No hay que montar X?", "Podemos, pero ya tenemos una parábola con residuo 0.", "", "Ninguna otra puede mejorarla."],
  ]),
  ejercicio(7, "cuartica", [
    ["¿Cuánto es f(−1)?", "Elevamos a la cuarta y sumamos x.", r`(-1)^4 + (-1) = 0`, "Se anula."],
    ["¿Dónde están ℓ₀ y ℓ₁?", "Las multiplicamos por 0, así que no hace falta escribirlas.", "", "Nos ahorramos cuentas."],
    ["¿Cómo compruebo p₂?", "Probamos en los tres nodos.", r`p_2(2) = 12 + 6 = 18`, "Coincide."],
    ["¿Puede ir el 1 detrás del 2?", "Sí: añadimos el nodo nuevo al final, sin ordenar.", "", "El polinomio no depende del orden."],
    ["¿De dónde salen 9 y 3?", "Los calculamos con los tres primeros nodos.", r`\dfrac{18 - 0}{2} = 9 ; \quad \dfrac{9 - 0}{2 - (-1)} = 3`, "Son la diagonal anterior."],
    ["¿Por qué esos tres factores?", "Ponemos los nodos que ya teníamos: −1, 0 y 2.", "", "Así el término nuevo no estropea lo anterior."],
  ]),
  ejercicio(8, "cuatro-nodos", [
    ["¿Por qué h = π/3?", "Dividimos la longitud π entre tres tramos.", r`h = \dfrac{\pi}{3}`, "Cuatro nodos, tres huecos."],
    ["¿Por qué la cuarta derivada?", "El orden es el número de nodos que usamos.", r`(\cos x)'''' = \cos x`, "Su máximo es 1."],
    ["¿De dónde sale el 24?", "Usamos el máximo del producto de cuatro nodos.", r`\max|\omega| = h^4 ; \quad 4! = 24`, "La h va a la cuarta."],
    ["¿Por qué a trozos es peor?", "Con rectas solo usamos dos nodos en cada tramo.", "", "La cota baja más despacio con h."],
  ]),
  ejercicio(9, "newton", [
    ["¿Es obligatorio ordenar?", "Para Newton no; ordenamos porque el apartado b) lo necesita.", "", "Así el triángulo queda limpio."],
    ["¿Por qué divido entre 1?", "Vemos que los nodos seguidos están a distancia 1.", r`\dfrac{2 - 1}{2 - 1} = 1`, "Sale la propia resta."],
    ["¿Entre qué divido ahora?", "Restamos el nodo final y el inicial.", r`3 - 1 = 2`, "No el nodo de al lado."],
    ["¿Solo hay un número de orden 3?", "Con cuatro datos nos queda una única diferencia.", "", "Por eso el grado es 3."],
    ["¿Y los números de abajo?", "No los usamos en esta forma.", "", "Tomamos el primero de cada columna."],
    ["¿Puedo usar el polinomio en 2,5?", "Aquí nos piden la interpolación a trozos, no el polinomio.", "", "Coinciden por casualidad en este punto."],
    ["¿Qué recta uso?", "Tomamos la que une (2, 2) con (3, 1).", "", "Estamos justo en el medio."],
  ]),
  ejercicio(10, "chebyshev", [
    ["¿Por qué 3/2 y 1/2?", "Tomamos el centro del intervalo y la mitad de su longitud.", r`\dfrac{1+2}{2} ; \quad \dfrac{2-1}{2}`, "Así pasamos de [−1, 1] a [1, 2]."],
    ["¿Qué ángulos son?", "Sustituimos k y nos salen π/6, π/2 y 5π/6.", r`\cos\dfrac{\pi}{6} \approx 0{,}86603`, "En radianes."],
    ["¿Por qué 1/32?", "Elevamos 1/4 al cubo y multiplicamos por 2.", r`2 \cdot \dfrac{1}{64} = \dfrac{1}{32}`, "El exponente es el número de nodos."],
    ["¿Por qué en x = 1?", "Como 2/x³ decrece, su mayor valor lo tenemos a la izquierda.", "", "M₃ = 2."],
    ["¿Y con nodos equiespaciados?", "Nos saldría una cota mayor.", r`\dfrac{2 \cdot 0{,}125}{9\sqrt{3}} \approx 1{,}6 \cdot 10^{-2}`, "Chebyshev mejora la cota."],
  ]),
  ejercicio(11, "spline", [
    ["¿Por qué no miro x = −1?", "Si sustituimos, sale 0 sin condicionar a ni b.", r`s_1(-1) = 0`, "Los extremos ya se cumplen."],
    ["¿Cuánto es s₂(0)?", "Sustituimos x − 2 por −2.", r`-8 + 4c - 2d + 18 = 0`, "Queda la segunda ecuación."],
    ["¿Cómo derivo sin desarrollar?", "Derivamos respecto de x − 2 y sustituimos.", r`3 (x-2)^2 + 2c (x-2) + d`, "Es más corto que expandir."],
    ["¿Por qué también la segunda?", "Exigimos a un spline cúbico continuidad hasta la segunda derivada.", "", "Ya tenemos cuatro ecuaciones."],
    ["¿Qué significa «no un nudo»?", "Pedimos que la tercera derivada no salte en el nodo interior.", "", "Los dos trozos ya la tienen igual a 6."],
    ["¿Por qué en función de c?", "Tres ecuaciones nos permiten escribir las otras tres letras con c.", "", "La cuarta fija c."],
    ["¿De dónde sale c − 7?", "Sustituimos a y b en el lado izquierdo.", r`3 + 2(c-9) + 8 - c = c - 7`, "El derecho da 17 − 2c."],
    ["¿Los dos trozos son el mismo?", "Si los desarrollamos, obtenemos el mismo polinomio.", r`x^3 + 2x^2 + x`, "Con tres nodos y esta condición es una sola cúbica."],
  ]),
  ejercicio(12, "fourier4", [
    ["¿Por qué 2/4?", "Tomamos 2/m con m = 4 datos.", String.raw`\dfrac{2}{m}`, "Y al final dividimos a₀ entre 2."],
    ["¿Y los otros dos datos?", "Los multiplicamos por un coseno que vale 0.", String.raw`\cos \dfrac{\pi}{2} = 0`, "No aportan."],
    ["¿Tiene sentido que sea 0?", "Vemos que los datos son simétricos.", "", "Una función par no lleva seno."],
    ["¿Cómo compruebo?", "Sustituimos cada nodo en q.", "", "Debe quedar cerca de cada dato."],
    ["¿Por qué no interpola?", "Contamos 3 coeficientes para 4 datos.", "", "Falta el término cos 2x."],
  ]),
  ejercicio(13, "fourier3", [
    ["¿Qué es m?", "Contamos los datos: son tres.", "", "m = 3 y n = 1."],
    ["¿Por qué no hay más sumandos?", "Multiplicamos los demás datos, que valen 0.", "", "Desaparecen."],
    ["¿Cuánto es cos 120°?", "Leemos en la circunferencia.", String.raw`\cos \dfrac{2\pi}{3} = -\dfrac{1}{2}`, "Por eso se anula."],
  ]),
  ejercicio(14, "abs", [
    ["¿Por qué vale 0?", "Integramos una función impar en un intervalo simétrico.", "", "Las dos mitades se cancelan."],
    ["¿Cuánto vale la integral?", "Sumamos dos triángulos de área 1/2.", "", "Vale 1."],
    ["¿Cómo integro?", "Doblamos la integral entre 0 y 1.", String.raw`\int_0^1 (3x^3 - x)\, dx = \dfrac{1}{4}`, "Por 5/2 da 5/8."],
    ["¿De dónde sale 3/16?", "Restamos 5/16 a 1/2.", "", "Es el término constante."],
  ]),
  ejercicio(15, "intervalo", [
    ["¿Cómo despejo x?", "Sumamos 1 y dividimos entre 2.", String.raw`x = \dfrac{t + 1}{2}`, "Y elevamos al cuadrado."],
    ["¿Para qué cambiar t²?", "Separamos la parte que la recta no puede recoger.", "", "La parte en P₂ se descarta."],
    ["¿Por qué vale quitar P₂?", "Usamos que es ortogonal a 1 y a t.", "", "No cambia los otros coeficientes."],
    ["¿Cómo compruebo?", "Integramos las dos y vemos que tienen la misma media.", String.raw`\dfrac{1}{2} - \dfrac{1}{6} = \dfrac{1}{3}`, "Coincide con la media de x²."],
  ]),
  ...dudasExtra(EJ_NUM, "num4-ejercicios", 16, "Ingeniería; Métodos Numéricos"),
];

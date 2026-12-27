import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_NUM } from "@/components/lesson/notebook/uni-extra/ej-num";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Métodos Numéricos";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `unum5-${slug}`, setId: "num5-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `unum5-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_NUM5: ExerciseDoubts[] = [
  ejercicio(0, "pendientes", [
    ["¿Por qué centrada y no progresiva?", [["Tenemos un dato a cada lado, y eso nos da un error menor.", r`h^2 \text{ frente a } h`]], "Siempre que hay dos vecinos conviene la centrada."],
    ["¿No uso el valor en 1?", [["En el cociente restamos solo los vecinos.", r`y(2) - y(0)`]], "No: el punto central se cancela en esta fórmula."],
    ["¿Puede salir negativa?", [["Si bajamos de 2 a 0, la pendiente nos sale negativa.", r`0 - 2 = -2`]], "Sí: ahí la función decrece."],
  ]),
  ejercicio(1, "coseno", [
    ["¿Por qué h = 0,25 y no 0,5?", [["Podríamos usar 0 y 1, pero nos alejaríamos del punto.", r`h = 0{,}25`]], "Cuanto menor es h, menor es el error."],
    ["¿Por qué divido entre 0,5?", [["Entre los dos puntos avanzamos dos pasos.", r`2h = 0{,}5`]], "Es la distancia en x entre los datos que restas."],
    ["¿De dónde sale esa fórmula?", [["Restamos la pendiente izquierda a la derecha y dividimos entre h.", r`\dfrac{f(c+h) - f(c)}{h} - \dfrac{f(c) - f(c-h)}{h}`]], "Es cuánto cambia la pendiente por unidad de x."],
    ["¿Cómo sé que va bien?", [["Comparamos con la derivada exacta del coseno.", r`-\cos 0{,}5 \approx -0{,}8776`]], "Se parece mucho: −0,8736 frente a −0,8776."],
  ]),
  ejercicio(2, "atras", [
    ["¿Quién es x₀ aquí?", [["Ordenamos los nodos de menor a mayor.", r`x_0 = c - 2h, \; x_1 = c - h, \; x_2 = c`]], "x₀ es el más lejano de c."],
    ["¿Por qué 2h² abajo?", [["Dividimos dos veces: entre h en las de orden 1 y ahora entre la separación total.", r`x_2 - x_0 = 2h`]], "En orden 2 se divide entre la distancia de los extremos."],
    ["¿De dónde sale 3h?", [["Sustituimos x = c en el paréntesis.", r`2c - (c - 2h) - (c - h) = 3h`]], "Es la derivada del producto en c."],
    ["¿Cómo se agrupa?", [["Ponemos todo sobre 2h y sumamos.", r`2(f_1 - f_0) + 3(f_2 - 2f_1 + f_0)`]], "Quedan 3 para f(c), −4 para f(c − h) y 1 para f(c − 2h)."],
    ["¿Por qué basta con x²?", [["Las constantes y las rectas las reproduce la parábola; probamos la mayor.", r`p = f`]], "Con x² la interpolación es la propia función, así que debe acertar."],
  ]),
  ejercicio(3, "segunda", [
    ["¿Son las mismas diferencias de antes?", [["Tomamos ahora nodos centrados en c.", r`c - h, \; c, \; c + h`]], "Cambian los nodos, no el método."],
    ["¿Por qué aparece un 2 abajo?", [["Dividimos la resta entre la distancia de los extremos.", r`x_2 - x_0 = 2h`]], "Es la definición de diferencia de orden 2."],
    ["¿Hace falta escribir todo p₂?", [["Lo piden, y así vemos qué término tiene x².", r`(x - c + h)(x - c)`]], "Sí en el examen: el enunciado lo pide."],
    ["¿Qué pasa con los otros términos?", [["Derivamos dos veces una constante y una recta: nos da cero.", r`(ax + b)'' = 0`]], "Solo aporta el término cuadrático."],
    ["¿Depende de x el resultado?", [["La derivada segunda de una parábola nos sale constante.", r`p_2'' = \text{cte}`]], "No: vale lo mismo en c que en cualquier punto."],
  ]),
  ejercicio(4, "reciproca", [
    ["¿Cuántos nodos tengo?", [["Avanzamos de 0,5 en 0,5 desde 1 hasta 2.", r`1, \; 1{,}5, \; 2`]], "Tres nodos y dos trozos."],
    ["¿Por qué h/2?", [["Sumamos dos trapecios de base h.", r`\dfrac{h}{2}(f_0 + f_1) + \dfrac{h}{2}(f_1 + f_2)`]], "Por eso el nodo central sale dos veces."],
    ["¿Por qué aquí es h/3?", [["Integramos la parábola por los tres puntos, y nos queda ese factor.", r`h = 0{,}5`]], "h es la distancia entre nodos, no el intervalo entero."],
  ]),
  ejercicio(5, "izquierdo", [
    ["¿Hay n o n + 1 trozos?", [["Contamos los huecos entre nodos.", r`x_0, x_1, \ldots, x_n`]], "n + 1 nodos dejan n trozos."],
    ["¿Por qué no sale f(xₙ)?", [["En cada trozo tomamos el extremo izquierdo.", r`[x_{n-1}, x_n] \to f(x_{n-1})`]], "El último nodo nunca es extremo izquierdo."],
    ["¿Puedo sumar las cotas?", [["El error total es la suma de errores, y la acotamos término a término.", r`|E_1 + E_2| \le |E_1| + |E_2|`]], "Sí: es la desigualdad triangular."],
    ["¿Por qué pasa de h² a h?", [["Sustituimos el número de trozos.", r`n h^2 = (nh)\, h = (b-a)\, h`]], "Al haber más trozos se pierde un orden."],
  ]),
  ejercicio(6, "coseno-area", [
    ["¿Por qué n = 4?", [["Contamos huecos, no datos.", r`5 - 1 = 4`]], "Con cinco datos hay cuatro subintervalos."],
    ["¿Qué datos se doblan?", [["Doblamos los interiores.", r`f_1, f_2, f_3`]], "Los extremos cuentan una vez."],
    ["¿De dónde sale 2,5782?", [["Sumamos los tres interiores.", r`0{,}9689 + 0{,}8776 + 0{,}7317 = 2{,}5782`]], "Es la suma que luego se multiplica por 2."],
    ["¿Quién lleva el 4?", [["Damos 4 a los de índice impar.", r`f_1, f_3`]], "Son los centros de cada parábola."],
    ["¿Por qué difieren las dos?", [["Usamos cuerdas en una y parábolas en la otra.", r`\sin 1 \approx 0{,}8415`]], "La parábola sigue mejor la curva."],
  ]),
  ejercicio(7, "seno", [
    ["¿Por qué el ancho es 2h?", [["Cubrimos dos subintervalos con cada punto medio.", r`x_2 - x_0 = 2h`]], "El nodo central de [x₀, x₂] es x₁."],
    ["¿Qué es m?", [["Contamos los rectángulos.", r`m = \dfrac{n}{2}`]], "Con m = 2 hay n = 4 subintervalos."],
    ["¿Por qué f(3π/2) es negativo?", [["Dividimos un seno que vale −1.", r`\dfrac{-1}{3\pi/2} = -\dfrac{2}{3\pi}`]], "La curva va por debajo del eje: resta área."],
    ["¿Qué hago en x = 0?", [["No podemos dividir entre cero: usamos el dato.", r`f(0) = 1`]], "El enunciado lo fija, y es su límite."],
    ["¿Por qué entre 6 y no entre 12?", [["Sumamos m errores de ancho 2h.", r`m\, \dfrac{(2h)^3}{24} = \dfrac{(b-a) h^2}{6}`]], "La constante sale de esa suma."],
    ["¿Las cotas cuadran con la realidad?", [["Comparamos con el valor exacto, cercano a 1,4182.", r`|1{,}4182 - 1{,}4125| \approx 0{,}006`]], "Sí: el error real queda bajo la cota."],
  ]),
  ejercicio(8, "paso", [
    ["¿Por qué el máximo está en 1?", [["Vemos que 2/x³ decrece al crecer x.", r`f''(1) = 2, \; f''(2) = 0{,}25`]], "Se toma el mayor de todo el intervalo."],
    ["¿De dónde sale h²/6?", [["Sustituimos b − a = 1 y M₂ = 2.", r`\dfrac{1 \cdot h^2 \cdot 2}{12} = \dfrac{h^2}{6}`]], "Es la cota del trapecio con estos datos."],
    ["¿Cómo despejo?", [["Multiplicamos por 6 y hacemos la raíz.", r`h^2 < 0{,}12`]], "Como h es positivo, solo vale la raíz positiva."],
    ["¿Puedo quedarme con h = 0,34?", [["Necesitamos que quepa un número entero de trozos.", r`\dfrac{1}{0{,}34} \approx 2{,}94`]], "No: el paso es (b − a)/n."],
    ["¿Por qué 4 nodos?", [["Contamos un nodo más que trozos.", r`n + 1 = 4`]], "Los nodos son 1; 4/3; 5/3 y 2."],
  ]),
  ejercicio(9, "exponencial", [
    ["¿Para qué miro g'''?", [["Con su signo sabemos si g'' sube o baja.", r`g''' < 0`]], "Así el máximo se busca solo en los extremos."],
    ["¿No es el máximo el de g?", [["Acotamos la derivada segunda, que es la que manda en el error.", r`M_2 = \max |g''|`]], "No: la cota del trapecio usa g''."],
    ["¿De dónde sale (b − a)³?", [["Sustituimos h por su expresión.", r`(b-a) h^2 = \dfrac{(b-a)^3}{n^2}`]], "Es la misma cota escrita con n."],
    ["¿Qué pasa con la desigualdad?", [["Multiplicamos por n² y dividimos entre 0,01. Son positivos, así que la desigualdad no cambia de sentido.", r`n^2 > 1449{,}8`]], "Luego se toma la raíz."],
    ["¿Por qué no 38?", [["Probamos con 38 y nos pasamos de la tolerancia.", r`\dfrac{14{,}498}{38^2} \approx 0{,}01004`]], "Con 38 la cota supera 0,01."],
  ]),
  ejercicio(10, "cubica", [
    ["¿No habrá que calcular algo?", [["Nos basta la fórmula del error.", r`f^{(4)}`]], "No: todo depende de la derivada cuarta."],
    ["¿Cómo llego a cero?", [["Derivamos cuatro veces.", r`3x^2, \; 6x, \; 6, \; 0`]], "A la cuarta derivada ya no queda nada."],
    ["¿Y si n fuera 1?", [["Aplicamos Simpson simple y también nos da exacto.", r`\dfrac{1}{6}(0 + 4 \cdot \dfrac{1}{8} + 1) = \dfrac{1}{4}`]], "Sí: es exacta para cualquier n."],
  ]),
  ejercicio(11, "cuarta", [
    ["¿Cinco nodos no es n = 5?", [["Contamos huecos entre nodos.", r`5 - 1 = 4`]], "n = 4, que además es par."],
    ["¿Cuántos decimales guardo?", [["Guardamos cuatro y redondeamos al final.", r`1{,}75^4 \approx 9{,}3789`]], "Redondear antes desplaza el resultado."],
    ["¿Cuánto me equivoco?", [["Comparamos con la integral exacta.", r`207{,}6 - 207{,}7266 \approx -0{,}1266`]], "Unas 13 centésimas, justo lo que predice la fórmula."],
    ["¿Por qué no hay que acotar?", [["Vemos que la derivada cuarta vale lo mismo en todo punto.", r`(1 + x^4)^{(4)} = 24`]], "El máximo es el propio 24."],
    ["¿De dónde sale 324 000?", [["Despejamos la potencia cuarta de n.", r`n^4 > \dfrac{0{,}4 \cdot 81}{10^{-4}} = 324\,000`]], "Después se hace la raíz cuarta."],
    ["¿Por qué no vale 23?", [["Necesitamos n par y mayor que 23,86.", r`n = 2m`]], "El primero que cumple las dos cosas es 24."],
  ]),
  ejercicio(12, "cotes", [
    ["¿Por qué −1/3 y 1/3?", [["Partimos la longitud 2 en tres trozos iguales.", r`h = \dfrac{2}{3}`]], "Cuatro nodos dejan tres huecos."],
    ["¿Puedo suponer la simetría?", [["Los nodos son simétricos y, al reflejar, la fórmula no nos cambia.", r`\omega_1 = \omega_4`]], "Sí; las cuatro ecuaciones dan lo mismo."],
    ["¿Cómo resuelvo el sistema?", [["Restamos las dos ecuaciones.", r`\left(2 - \dfrac{2}{9}\right)\omega_2 = 2 - \dfrac{2}{3}`]], "Sale ω₂ = 3/4 y después ω₁ = 1/4."],
    ["¿No es grado 4?", [["Probamos x⁴ y no coincide.", r`\int_{-1}^{1} x^4\, dx = \dfrac{2}{5}`]], "Al fallar x⁴, el grado es 3."],
    ["¿De dónde salen los nodos nuevos?", [["Sustituimos cada t en el cambio.", r`t = -\tfrac{1}{3} \Rightarrow x = \dfrac{2a+b}{3}`]], "Reparten [a, b] en tres partes iguales."],
    ["¿Por qué (b − a)/8?", [["Multiplicamos el factor de escala por 1/4.", r`\dfrac{b-a}{2} \cdot \dfrac{1}{4}`]], "Y quedan coeficientes 1, 3, 3, 1."],
  ]),
  ejercicio(13, "peso", [
    ["¿Por qué no sale 2 al integrar 1?", [["Integramos con el peso dentro.", r`\int_{-1}^{1} (1 + x^2)\, dx = 2 + \dfrac{2}{3}`]], "La suma de pesos es esa integral."],
    ["¿Y si x₀ fuera cero?", [["Entonces los dos nodos coinciden y con x² nos fallaría.", r`0 \ne \dfrac{16}{15}`]], "No puede ser cero, así que A₀ = A₁."],
    ["¿Cuál es x₀?", [["Despejamos el cuadrado.", r`x_0^2 = \dfrac{16}{15} \cdot \dfrac{3}{8} = \dfrac{2}{5}`]], "Uno es la raíz negativa y el otro la positiva."],
    ["¿Qué integrales comparo?", [["Multiplicamos la potencia por el peso.", r`\int_{-1}^{1} (x^4 + x^6)\, dx = \dfrac{24}{35}`]], "La fórmula da 32/75, distinto."],
    ["¿No evalúo el integrando entero?", [["Tomamos como f solo la exponencial.", r`f(x) = e^{-x}`]], "No: el factor 1 + x² ya lo recogen A₀ y A₁."],
  ]),
  ejercicio(14, "salto", [
    ["¿Por qué solo hasta x?", [["Tenemos dos incógnitas: nos bastan dos ecuaciones.", r`A, \; B`]], "Los nodos ya están fijados."],
    ["¿No llega a grado 3?", [["Probamos x² y no coincide.", r`\dfrac{1}{2}\left(\dfrac{1}{9} + \dfrac{4}{9}\right) = \dfrac{5}{18}`]], "Los nodos no son los de Gauss, así que se queda en grado 1."],
    ["¿Por qué un 3 delante?", [["Derivamos el cambio de variable.", r`dx = 3\, dt`]], "El intervalo nuevo mide tres veces más."],
    ["¿No evalúo en 1/3 y 2/3?", [["Evaluamos en los nodos ya llevados.", r`3 \cdot \tfrac{1}{3} = 1, \; 3 \cdot \tfrac{2}{3} = 2`]], "Usar 1/3 y 2/3 sería integrar en [0, 1]."],
  ]),
  ejercicio(15, "gauss", [
    ["¿De dónde salen 5/2 y 3/2?", [["Tomamos el centro y la semilongitud.", r`\dfrac{1+4}{2}, \; \dfrac{4-1}{2}`]], "Centro 2,5 y mitad del ancho 1,5."],
    ["¿Puedo usar 0,5773?", [["Sí, pero nos cambia algo el segundo decimal.", r`I \approx 206{,}23`]], "Con 1/√3 sale 206,25 exacto."],
    ["¿Cómo sale 137,5 tan redondo?", [["Al sumar, las potencias impares de la raíz se nos anulan.", r`(a+d)^4 + (a-d)^4 = 2a^4 + 12a^2 d^2 + 2d^4`]], "Con d² = 3/4 todo es exacto."],
    ["¿Por qué no es exacto?", [["Integramos grado 4, y nos pasa del grado de la fórmula.", r`\text{grado } 3`]], "Gauss con 2 nodos solo garantiza hasta grado 3."],
  ]),
  ...dudasExtra(EJ_NUM, "num5-ejercicios", 16, "Ingeniería; Métodos Numéricos"),
];

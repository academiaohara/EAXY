import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Estadística";
const r = String.raw;

/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uest4-${slug}`,
  setId: "est4-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uest4-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EST4: ExerciseDoubts[] = [
  ejercicio(0, "calorias", [
    ["¿Por qué no usamos la mediana?", [["Nos piden la media de la ciudad, y su estimador es la media de la muestra."]], "Cada parámetro tiene su estimador."],
    ["¿La de B es mejor por tener más datos?", [["Con más datos esperamos un error menor.", r`10\,000 > 5000`]], "Es más precisa, pero sigue siendo una estimación."],
    ["¿Con 10 000 datos no es ya la media real?", [["Seguimos sin medir a toda la ciudad."]], "Solo coincidiría con seguridad si midiéramos a todos."],
  ]),
  ejercicio(1, "partidos", [
    ["¿De qué son el 497 y el 700?", [["Contamos 497 casos favorables de 700 personas preguntadas."]], "Favorables arriba, total abajo."],
    ["¿Qué significa insesgado?", [["Si repetimos la encuesta muchas veces, el promedio de las proporciones acierta la real.", r`E(\hat p) = p`]], "No se desvía sistemáticamente."],
  ]),
  ejercicio(2, "paquetes", [
    ["¿Por qué no usamos 4 directamente?", [["El 4 nos describe un paquete suelto; aquí hablamos de la media de 16."]], "La media varía menos que un dato."],
    ["¿De dónde sale el 2 de arriba?", [["Es la distancia que nos permiten entre la media muestral y la real.", r`|\bar X - \mu| \le 2`]], "Dividida entre la desviación de la media."],
    ["¿Para qué sirve el dato 0,6915?", [["Lo usaríamos si la desviación fuera 4 y no 1.", r`\dfrac{2}{4} = 0{,}5`]], "Está de sobra: no lo necesitamos."],
  ]),
  ejercicio(3, "ochenta", [
    ["¿Por qué no cogemos 0,8416?", [["Ese acumula 0,8 y nos dejaría un 20 % en cada cola.", r`2 \cdot 0{,}8 - 1 = 0{,}6`]], "Daría una confianza del 60 %, no del 80 %."],
    ["¿Por qué raíz de 5000?", [["Dividimos la desviación entre la raíz del número de datos.", r`\sqrt{5000} \approx 70{,}71`]], "Es el error típico de la media."],
    ["¿Qué significa el 80 %?", [["Si repetimos el muestreo, 8 de cada 10 intervalos contienen la media."]], "Habla del método, no de este intervalo concreto."],
    ["¿Y si nos dan la varianza?", [["Sacamos la raíz antes de ponerla en la fórmula.", r`\sigma = \sqrt{\sigma^2}`]], "Más varianza es más desviación y más error."],
  ]),
  ejercicio(4, "noventaynueve", [
    ["¿Por qué 2,58 y no 2,33?", [["Con 2,33 nos queda un 1 % en cada cola.", r`2 \cdot 0{,}99 - 1 = 0{,}98`]], "Sería al 98 %."],
    ["¿Por qué 10 entre 6?", [["Dividimos entre la raíz de 36.", r`\sqrt{36} = 6`]], "Raíz de n, no n."],
    ["¿La media 120 tiene que estar dentro?", [["Siempre: construimos el intervalo alrededor de ella."]], "Es el centro."],
    ["¿Con casi el triple de datos, el error es un tercio?", [["Comparamos las raíces, no los tamaños.", r`\dfrac{2{,}58}{4{,}3} = 0{,}6`]], "El error baja con la raíz de n."],
    ["¿Perdemos confianza al acortarse?", [["Mantenemos el mismo 2,58; solo cambiamos n."]], "No: el 99 % es igual y ganamos precisión."],
  ]),
  ejercicio(5, "piloto", [
    ["¿Cómo sale 1812?", [["Sumamos las seis velocidades.", r`300 + 297 + 306 + 305 + 301 + 303 = 1812`]], "Luego dividimos entre 6."],
    ["¿De dónde sale 56?", [["Sumamos los cuadrados de las distancias a 302.", r`4 + 25 + 16 + 9 + 1 + 1 = 56`]], "Y dividimos entre 5, no entre 6."],
    ["¿Por qué no el dato de 6 grados?", [["Restamos 1 al número de datos.", r`6 - 1 = 5`]], "El de 6 grados está de sobra."],
    ["¿Por qué no usamos 1,96?", [["No conocemos σ: solo tenemos S, y la muestra es muy pequeña."]], "Toca t de Student."],
    ["¿Es un 90 % de las vueltas?", [["No hablamos de vueltas sueltas, sino de la media."]], "El 90 % se refiere a los intervalos que contienen la media."],
    ["¿No es al revés, más ancho y menos fiable?", [["Si abarcamos más, acertamos más a menudo.", r`t_5 = 2{,}015 > 1{,}4759`]], "Más ancho: más confianza y menos precisión."],
  ]),
  ejercicio(6, "energia", [
    ["¿Qué hacemos con el 0,443?", [["Lo comparamos con 0,05 para decidir si suponemos normalidad."]], "Es mayor, así que la suponemos."],
    ["¿Qué significa el subíndice?", [["Indicamos los grados de libertad y el área que queda por debajo."]], "n − 1 y 1 − α/2."],
    ["¿Por qué área 0,95 si es al 90 %?", [["Repartimos el 10 % en dos colas.", r`1 - \dfrac{0{,}10}{2} = 0{,}95`]], "Por debajo quedan el centro y una cola."],
    ["¿Puedo redondear S a 1?", [["Guardamos los decimales hasta el final.", r`0{,}3637 \ne 0{,}3668`]], "Redondear antes cambia la tercera cifra."],
  ]),
  ejercicio(7, "aficionados", [
    ["¿Por qué S y no σ?", [["La desviación que nos dan sale de la muestra."]], "Por eso usaremos la t."],
    ["¿Con 120 grados de libertad no vale 1,96?", [["Casi: nos dan la t y es algo mayor.", r`1{,}9799 > 1{,}96`]], "Usamos el valor del enunciado."],
    ["¿Qué es raíz de 121?", [["Tenemos un número exacto.", r`\sqrt{121} = 11 ; \quad \dfrac{55}{11} = 5`]], "Multiplicamos la t por 5."],
    ["¿Es el gasto de un aficionado?", [["Estimamos la media de todos, no lo que gasta uno."]], "Una persona puede gastar bastante más o menos."],
  ]),
  ejercicio(8, "cortes", [
    ["¿Por qué dividimos entre 200?", [["Contamos sobre el total de fallos revisados."]], "Sale 0,77, es decir, el 77 %."],
    ["¿De dónde sale 0,23?", [["Restamos la proporción a 1.", r`1 - 0{,}77 = 0{,}23`]], "Son los fallos sin corte total."],
    ["¿Por qué no la t?", [["Para proporciones aproximamos siempre por la normal."]], "La t es para medias."],
    ["¿Se compara con la anchura?", [["Comparamos el error, que es la mitad de la anchura.", r`0{,}8283 - 0{,}7117 \approx 2 \cdot 0{,}0583`]], "El error es lo que se suma y se resta."],
  ]),
  ejercicio(9, "velocidad", [
    ["¿Qué hacemos con la normalidad?", [["Nos dicen que la velocidad es normal, así que la media muestral también lo es."]], "Usamos z porque, además, σ es conocida."],
    ["¿De dónde sale la fórmula?", [["Imponemos que el error no pase de 2 y despejamos.", r`1{,}96 \cdot \dfrac{4}{\sqrt n} \le 2`]], "Se eleva al cuadrado al final."],
    ["¿Por qué no 15?", [["Con 15 nos pasamos del error.", r`1{,}96 \cdot \dfrac{4}{\sqrt{15}} \approx 2{,}02`]], "Hace falta una más."],
  ]),
  ejercicio(10, "cuantos", [
    ["¿Se puede usar la muestra anterior?", [["La tomamos como piloto para tener una idea de p."]], "Sí, pero la proporción real podría ser otra."],
    ["¿425,22 no se queda en 425?", [["Con 425 todavía no llegamos.", r`425 < 425{,}22`]], "Subimos siempre."],
    ["¿Por qué 0,5?", [["Con ese valor obtenemos el producto mayor posible.", r`0{,}5 \cdot 0{,}5 = 0{,}25 > 0{,}77 \cdot 0{,}23`]], "Nos cubrimos ante cualquier p."],
    ["¿Cuál de los dos escribo?", [["Respondemos a lo que pregunte: con piloto, 426; sin suponer nada, 601."]], "Para garantizarlo del todo, 601."],
  ]),
  ejercicio(11, "audiencia", [
    ["¿De dónde sale 0,99?", [["Repartimos el 2 % en dos colas.", r`1 - 0{,}01 = 0{,}99`]], "Buscamos el área 0,99."],
    ["¿El error es 3 o 0,03?", [["Trabajamos en tanto por uno, igual que p."]], "0,03."],
    ["¿Hace falta el tamaño de la población?", [["No lo usamos en esta fórmula si la población es grande."]], "Solo cuentan la confianza, p y el error."],
    ["¿Por qué tantas personas?", [["Pedimos mucha confianza y poco error a la vez.", r`\left(\dfrac{2{,}3263 \cdot 0{,}5}{0{,}03}\right)^2 \approx 1503{,}24`]], "Las dos exigencias suben n."],
  ]),
  ...dudasExtra(EJ_EST, "est4-ejercicios", 12, "Ingeniería; Estadística"),
];

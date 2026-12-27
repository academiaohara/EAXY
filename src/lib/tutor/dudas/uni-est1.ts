import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Estadística";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uest1-${slug}`, setId: "est1-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uest1-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EST1: ExerciseDoubts[] = [
  ejercicio(0, "pilotos", [
    ["¿Qué es el rango?", [["Restamos el dato menor al mayor.", r`309 - 304 = 5`]], "Es la medida más rápida de dispersión, pero solo mira dos datos."],
    ["¿Para qué quiero la media si piden dispersión?", [["Medimos la dispersión como distancia a la media."], ["La usamos también en el coeficiente de variación."]], "Sin media no hay desviación ni CV."],
    ["¿Por qué divido entre 5 y no entre 6?", [["Tenemos una muestra, así que dividimos entre n menos 1.", r`n - 1 = 5`]], "Es la varianza muestral, la misma que da el programa."],
    ["¿Puedo comparar las varianzas sin hacer la raíz?", [["Sí podemos para ordenar, pero sus unidades van al cuadrado.", r`(\text{km/h})^2`]], "Para interpretar damos la desviación, en km/h."],
    ["¿Qué añade el CV si la unidad es la misma?", [["Dividimos por la media y quitamos el efecto del nivel.", r`CV = \dfrac{S}{\bar x}`]], "Aquí las medias son parecidas, así que confirma lo mismo."],
    ["¿Menos regular es más rápido o más lento?", [["Hablamos solo de cuánto varían, no de cuánto corre."]], "El piloto 1 es más regular y además tiene la media más alta."],
  ]),
  ejercicio(1, "consumo", [
    ["¿Qué significa sd?", [["Leemos las siglas en inglés de desviación típica."]], "Es la S, no la varianza."],
    ["¿Por qué las unidades van al cuadrado?", [["Elevamos al cuadrado las distancias a la media.", r`S^2 = \text{MWh}^2`]], "La varianza siempre lleva la unidad al cuadrado."],
    ["¿No es el RIC 100% menos 0%?", [["Con esas dos columnas calculamos el rango, no el RIC.", r`744{,}7086 - 740{,}818 = 3{,}8906`]], "El RIC usa las columnas 25% y 75%."],
    ["¿Qué quiere decir ese número?", [["Tomamos la mitad central de los datos y medimos su anchura."]], "La mitad de los partidos tiene consumos muy parecidos entre sí."],
  ]),
  ejercicio(2, "parada", [
    ["¿Por qué multiplico cada valor por su frecuencia?", [["Sumamos todos los datos, y el 1 aparece 42 veces.", r`1 \cdot 42 = 42`]], "La suma de los productos es la suma de las 136 pruebas."],
    ["¿De dónde sale 447?", [["Elevamos cada valor al cuadrado y lo multiplicamos por sus veces.", r`42 + 4 \cdot 27 + 9 \cdot 33 = 447`]], "Es un atajo para no restar la media 136 veces."],
    ["¿Puedo usar 1,24 en el CV?", [["Si lo hacemos, mezclamos la varianza con la media.", r`S^2 \approx 1{,}24 ; \quad S \approx 1{,}11`]], "No: el CV usa la desviación típica."],
    ["¿Dónde están media y desviación en la salida?", [["Las leemos en las columnas mean y sd."]], "No hay que calcular nada más."],
    ["¿Por qué no comparo las desviaciones?", [["Comparamos fallos con horas: son unidades distintas."], ["Además, vemos que sus medias son muy diferentes.", r`1{,}43 \ne 6`]], "Con unidades distintas se compara el CV."],
  ]),
  ejercicio(3, "sueldo", [
    ["¿Cuándo es representativa una media?", [["Miramos el CV: cuanto más pequeño, más juntos están los sueldos.", r`CV = 24\%`]], "No hay un corte exacto; se razona con el tamaño del CV."],
    ["¿Qué es la dispersión absoluta?", [["Pedimos una medida en euros, sin dividir por la media.", r`S = 276 \; \text{€}`]], "Absoluta es la desviación; relativa es el CV."],
    ["¿El 36 es el 36 % del sueldo?", [["Contamos personas ordenadas por sueldo, no euros."]], "Es la parte de empleados que cobra eso o menos."],
    ["¿Hace falta usar los 200 empleados?", [["Los usamos solo para traducir el porcentaje a personas."]], "Sirve para interpretar, no cambia el percentil."],
  ]),
  ejercicio(4, "partes", [
    ["¿Cómo sé cuál es la línea de dentro?", [["Recordamos que la línea gruesa es la mediana, nunca la media."]], "La media no aparece en el dibujo."],
    ["¿Una caja alta tiene más datos?", [["Sabemos que dentro de cada caja está la mitad central."]], "La altura indica dispersión, no cantidad de datos."],
    ["¿Cómo distingo medianas tan parecidas?", [["Comparamos la altura de las dos líneas sobre el mismo eje.", r`81 < 82`]], "La más baja es la del piloto A."],
    ["¿El extremo del bigote es un atípico?", [["Vemos atípicos solo cuando hay puntos sueltos."]], "El extremo del bigote es un dato normal."],
  ]),
  ejercicio(5, "vueltas", [
    ["¿Más rápido no sería el número más grande?", [["Medimos segundos por vuelta: cuantos menos, mejor."]], "El rápido es el que tiene los tiempos más bajos."],
    ["¿IQR es lo mismo que RIC?", [["Leemos las siglas en inglés del rango intercuartílico.", r`IQR = q_3 - q_1`]], "Sí, es el mismo número."],
    ["¿De dónde sale el 1,5?", [["Usamos el criterio habitual para las vallas."]], "Es un convenio: no se calcula."],
    ["¿Necesito la valla superior?", [["La calculamos para completar el intervalo, aunque 51 queda abajo."]], "Para decidir sobre 51 basta la inferior."],
    ["¿Atípico significa imposible?", [["Entendemos que es muy raro respecto al resto de sus vueltas."]], "No es imposible, pero sí llamativo."],
  ]),
  ejercicio(6, "regiones", [
    ["¿Qué dato del enunciado me ayuda?", [["Usamos la desviación, porque se ve en el tamaño del dibujo.", r`3{,}41 > 0{,}92`]], "Más desviación, caja y bigotes más largos."],
    ["¿Hace falta el CV?", [["Lo calculamos porque las medias son distintas."]], "Confirma que A está más dispersa también en proporción."],
    ["¿Los atípicos cuentan para la desviación?", [["Sí los contamos: están en la muestra y la hacen crecer."]], "Los tres puntos altos aumentan mucho la desviación."],
    ["¿Y si las medias fueran iguales?", [["Seguiríamos decidiendo por la dispersión."]], "La caja se asigna por lo que más diferencia a las muestras."],
  ]),
  ejercicio(7, "variable", [
    ["¿La variable es el piloto?", [["Anotamos un tiempo en cada carrera; el piloto solo separa los grupos."]], "La variable es el tiempo de vuelta."],
    ["¿No es discreta si hay 22 datos?", [["Miramos qué valores podría tomar, no cuántos tenemos."]], "Un tiempo puede tomar cualquier valor: es continua."],
    ["¿Vale también la media?", [["Sí la podemos dar: también es de posición central.", r`\bar x = 86{,}79873`]], "Cualquiera de las dos responde."],
    ["¿Qué otras no centrales hay?", [["Podemos dar q3, el mínimo o el máximo."]], "Cualquier posición que no sea el centro."],
  ]),
  ejercicio(8, "puestos", [
    ["¿Por qué no es cuantitativa?", [["Vemos que el puesto indica orden, no una cantidad medida."]], "La distancia entre puestos no tiene una unidad."],
    ["¿La moda es 4?", [["Distinguimos el valor de las veces que sale.", r`Mo = 2 ; \quad n_i = 4`]], "La moda es el puesto 2."],
    ["¿Cómo encuentro la posición central?", [["Acumulamos las veces hasta pasar de 11.", r`4 , 7 , 9 , 10 , 13`]], "Los datos 11 y 12 valen 7."],
    ["¿Por qué no un histograma?", [["Tenemos valores sueltos, no intervalos."]], "El histograma es para variables continuas."],
  ]),
  ejercicio(9, "graficos", [
    ["¿Importa que sean números?", [["Sí: vemos que son números que se cuentan."]], "Por eso es cuantitativa discreta."],
    ["¿El gráfico c no son barras?", [["Vemos que sus barras van pegadas y cubren intervalos."]], "Eso es un histograma."],
    ["¿Los sectores son incorrectos?", [["Podemos usarlos, pero comparamos peor los ángulos que las alturas."]], "Se prefieren las barras."],
    ["¿Qué escribo como razón?", [["Nombramos el tipo de variable y el gráfico que le toca."]], "Barras porque es discreta con pocos valores."],
  ]),
  ejercicio(10, "tabla", [
    ["¿Cómo sé que es discreta?", [["Vemos que solo puede valer 0, 1, 2 o 3."]], "Se cuenta, no se mide."],
    ["¿Para qué sirve lo de 102?", [["Lo usamos para comprobar el primer hueco.", r`136 - 102 = 34`]], "Los dos datos dan lo mismo."],
    ["¿Como mucho uno incluye el cero?", [["Sí: sumamos los de 0 y los de 1.", r`34 + 42 = 76`]], "Como mucho uno es uno o ninguno."],
    ["¿Cómo resuelvo las dos a la vez?", [["Sustituimos la segunda en la primera.", r`n_2 + n_2 + 6 = 60`], ["Despejamos.", r`n_2 = 27`]], "Después sumamos 6 para la otra."],
    ["¿Por qué no suman exactamente 1?", [["Redondeamos cada una a cuatro decimales.", r`0{,}25 + 0{,}3088 + 0{,}1985 + 0{,}2426 = 0{,}9999`]], "La diferencia es del redondeo."],
    ["¿Puedo sumar las relativas redondeadas?", [["Mejor dividimos cada acumulada absoluta entre 136.", r`\dfrac{103}{136} \approx 0{,}7574`]], "Así no se arrastra el error."],
  ]),
  ejercicio(11, "centro", [
    ["¿Divido entre 4, que son los valores?", [["Dividimos entre las pruebas, que son 136.", r`n = 34 + 42 + 27 + 33`]], "Los valores distintos no son los datos."],
    ["¿Por qué se mira la acumulada?", [["Buscamos el dato que está en el centro de la fila ordenada.", r`N_1 = 76 > 68`]], "Los datos 68 y 69 valen 1."],
    ["¿Cuándo no se podrían calcular?", [["Si tuviéramos colores, no podríamos sumar ni ordenar."]], "Con una nominal solo quedaría la moda."],
  ]),
  ...dudasExtra(EJ_EST, "est1-ejercicios", 12, "Ingeniería; Estadística"),
];

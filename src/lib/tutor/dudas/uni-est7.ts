import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_EST } from "@/components/lesson/notebook/uni-extra/ej-est";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Estadística";
const r = String.raw;

/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uest7-${slug}`,
  setId: "est7-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uest7-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_EST7: ExerciseDoubts[] = [
  ejercicio(0, "rodamiento", [
    ["¿Por qué no resto nada a 1?", [["La F de la Weibull ya es 1 menos la exponencial; al restarla, nos queda solo la exponencial.", r`1 - \left(1 - e^{-(t/\lambda)^k}\right)`]], "R es directamente la exponencial."],
    ["¿El exponente 0,5 es una raíz?", [["Sí: hacemos la raíz del cociente y luego cambiamos el signo.", r`\sqrt{1{,}2} \approx 1{,}0954`]], "Elevar a 0,5 es hacer la raíz cuadrada."],
    ["¿Qué tiene que ver k con degradarse?", [["Miramos el exponente de t en la tasa de fallo.", r`t^{k-1} = t^{-0{,}5}`], ["Al crecer t, vemos que esa potencia baja."]], "Con k menor que 1 el riesgo disminuye con el uso."],
  ]),
  ejercicio(1, "tasa", [
    ["¿De dónde sale 1,5?", [["Restamos 1 a la forma.", r`k - 1 = 2{,}5 - 1 = 1{,}5`]], "Es el exponente de la tasa de fallo."],
    ["¿Cómo elevo a 1,5?", [["Multiplicamos el número por su raíz.", r`0{,}4^{1{,}5} = 0{,}4 \cdot \sqrt{0{,}4} \approx 0{,}253`]], "Después se multiplica por 0,5."],
    ["¿Puede h pasar de 1?", [["Podemos: es un ritmo de fallos por año, no una probabilidad."]], "Sí, la tasa de fallo no tiene tope en 1."],
    ["¿No bastaba con mirar k?", [["Para saber si crece, nos basta k; los dos valores lo confirman."]], "Con k mayor que 1 hay desgaste."],
  ]),
  ejercicio(2, "doce", [
    ["¿Por qué 200 y no 500?", [["500 es la vida media; 200 es el tiempo que queremos aguantar.", r`\lambda = \dfrac{1}{500} ; \quad t = 200`]], "La media da λ; el intervalo da t."],
    ["¿Por qué se eleva a 12?", [["Necesitamos las 12 piezas a la vez, así que multiplicamos 12 factores iguales."]], "Es una serie de 12 componentes."],
    ["¿Por qué no multiplico los fallos?", [["Multiplicar los fallos nos daría la probabilidad de que fallen las 12 a la vez."]], "Basta un fallo: se usa el complementario de que no falle ninguna."],
  ]),
  ejercicio(3, "normal", [
    ["¿Por qué divido entre 28 000?", [["Tomamos λ como la inversa de la vida media.", r`\lambda = \dfrac{1}{28\,000}`]], "Media y λ son inversas."],
    ["¿No tengo que tipificar?", [["Si tipificamos sale 0, y a cada lado del 0 queda media probabilidad.", r`z = \dfrac{3000 - 3000}{200} = 0`]], "En la media, R vale 0,5 y la desviación no influye."],
    ["¿Por qué 0,8984 dos veces?", [["Tenemos dos componentes con la misma distribución y los dos hacen falta."]], "Cada uno aporta su factor."],
  ]),
  ejercicio(4, "copias", [
    ["¿Por qué tan baja?", [["Comparamos 9 años con una vida media de 4: es más del doble."]], "Por eso hacen falta muchas copias."],
    ["¿Qué significa 0,8946 elevado a n?", [["Es la probabilidad de que fallen las n a la vez; nos queda restarla a 1."]], "La fiabilidad es su complementario."],
    ["¿Por qué se da la vuelta a la desigualdad?", [["Dividimos por el logaritmo de un número menor que 1, que es negativo.", r`\ln 0{,}8946 < 0`]], "Al dividir por un negativo cambia el sentido."],
    ["¿No redondeo a 10?", [["Con 10 nos quedamos por debajo de lo pedido.", r`1 - 0{,}8946^{10} \approx 0{,}672`]], "Se redondea siempre hacia arriba."],
  ]),
  ejercicio(5, "bombas", [
    ["¿Puedo usar miles de horas?", [["Podemos, porque el tiempo y la media van en la misma unidad.", r`\dfrac{20\,000}{20\,000} = \dfrac{20}{20}`]], "El cociente no cambia."],
    ["¿Es la media o λ?", [["Nos dan la media, así que λ es su inversa.", r`\lambda = \dfrac{1}{30}`]], "En el exponente queda 20 entre 30."],
    ["¿Por qué se resta dos veces a 1?", [["Restamos una vez para el fallo de una bomba y otra para pasar de que fallen las dos a que alguna funcione."]], "Es la fórmula del paralelo."],
    ["¿Importa el orden de los bloques?", [["Multiplicamos los tres, y el producto no depende del orden."]], "En serie el orden no cambia la fiabilidad."],
  ]),
  ejercicio(6, "motor", [
    ["¿Por qué en serie si son del mismo subsistema?", [["El enunciado nos dice que hacen falta todos."]], "Necesitar todos es serie, estén donde estén."],
    ["¿Guardo tantos decimales?", [["Guardamos varios y redondeamos al final."]], "Redondear pronto cambia la última cifra."],
    ["¿Podía multiplicar los cinco a la vez?", [["Podemos; agruparlos nos sirve para el apartado b)."]], "Da lo mismo, pero el encendido se vuelve a usar."],
    ["¿Se duplica cada pieza o el conjunto?", [["Copiamos el encendido entero: dos ramas, cada una con sus dos piezas en serie."]], "Basta que una de las dos ramas funcione."],
    ["¿Por qué sube tan poco?", [["La inyección sigue igual y ahora es la que nos limita.", r`R_I \approx 0{,}9692`]], "Nunca se supera la fiabilidad de la inyección."],
    ["¿Qué hago con la copia que falla?", [["No la necesitamos: la otra ya asegura el encendido."]], "El encendido vale 1."],
    ["¿Aunque el encendido esté duplicado?", [["La copia no nos ayuda con la inyección, que no está duplicada."]], "Un fallo en serie tumba el motor."],
  ]),
  ejercicio(7, "camaras", [
    ["¿Qué significa cada bloque?", [["Llamamos éxito a que la cámara no vea defecto, porque F es que la pieza pase."]], "El bloque «funciona» cuando la cámara no detecta."],
    ["¿No vale usar simplemente «mayor»?", [["Si ocurre el suceso 3, ya tenemos F; y F ocurre además en otros casos."]], "Una unión nunca es menos probable que sus partes."],
    ["¿Por qué 0,93 y no 0,07?", [["0,07 es detectar; nosotros necesitamos no detectar.", r`1 - 0{,}07 = 0{,}93`]], "Se usa el complementario."],
    ["¿Por qué solo se multiplican 1 y 2?", [["Son las únicas que nos piden a la vez."]], "Forman la única rama en serie."],
    ["¿Qué son 0,07 y 0,01?", [["Los tomamos como fallos de las ramas 3 y 4: que sí vean defecto.", r`1 - 0{,}93 = 0{,}07 ; \quad 1 - 0{,}99 = 0{,}01`]], "Multiplicamos los fallos de las tres ramas."],
    ["¿Y lo que sabemos de la cámara 2?", [["Aunque la incluyamos, con la 3 ya hay camino."]], "La rama de la 3 asegura el resultado."],
  ]),
  ejercicio(8, "obra", [
    ["¿Parámetro o media?", [["Nos dan el parámetro 1/12, así que la media es 12 meses."]], "Con media 12 y t = 12 sale e⁻¹."],
    ["¿Aquí por qué F?", [["Queremos saber si cada tramo está terminado, y eso es durar 12 o menos."]], "En una obra el éxito es acabar."],
    ["¿No se suman las duraciones?", [["Las obras son simultáneas: no esperamos a terminar una para empezar la otra."]], "El camino está listo cuando lo están ambos tramos."],
    ["¿Por qué se multiplican aquí?", [["Necesitamos que los dos caminos tarden más, y son independientes."]], "Se abre el primero que termine."],
  ]),
  ejercicio(9, "tren", [
    ["¿Por qué el autobús no va en serie?", [["Lo usamos si falla el tren: basta uno de los dos."]], "Una alternativa es un paralelo."],
    ["¿Los frenos son serie o paralelo?", [["Nos basta con uno de los dos."]], "Van en paralelo, dentro de la serie del tren."],
    ["¿Es 1/5 la media?", [["No: la tomamos como λ. De la comunicación nos dan la media.", r`e^{-3 \cdot 1/5} ; \quad e^{-3/7}`]], "Con parámetro se multiplica; con media se divide."],
    ["¿Qué hago con k = 2?", [["Elevamos al cuadrado el cociente entre t y la escala.", r`\left(\dfrac{3}{8}\right)^2 \approx 0{,}1406`]], "Es la R de la Weibull."],
    ["¿De dónde sale 0,7964?", [["Restamos a 1 que fallen los dos frenos.", r`1 - (1 - 0{,}5488)^2 \approx 0{,}7964`]], "Es el grupo de frenos reducido a un bloque."],
    ["¿Por qué 4 y no 3?", [["El autobús tarda 4 horas, y eso es lo que le pedimos aguantar."]], "Cada bloque usa su propio tiempo."],
    ["¿Llegar es más probable que ir en tren?", [["Sí: con la reserva ganamos caminos.", r`0{,}7379 > 0{,}3339`]], "Un paralelo supera a cada rama."],
    ["¿Los frenos ya no cuentan?", [["Sin catenaria cortamos la serie del tren entera."]], "Solo queda el autobús."],
  ]),
  ejercicio(10, "lineas", [
    ["¿Por qué dos ramas?", [["Cada línea puede hacer el trabajo sola, así que las ponemos en paralelo."]], "Dentro de cada línea, serie."],
    ["¿Sirve sumar los fallos?", [["Sumarlos nos da casi lo mismo, pero es una aproximación."]], "Lo exacto es multiplicar las fiabilidades."],
    ["¿No redondeo a 1?", [["Con 4 decimales nos saldría 1, así que damos más cifras."]], "Ningún sistema real es seguro del todo."],
    ["¿Por qué no multiplico M y C de la línea 1?", [["Con R averiado, por esa línea no pasamos, funcionen o no M y C."]], "La rama entera queda fuera."],
  ]),
  ...dudasExtra(EJ_EST, "est7-ejercicios", 11, "Ingeniería; Estadística"),
];

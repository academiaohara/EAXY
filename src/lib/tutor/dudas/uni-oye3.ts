import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_OYE } from "@/components/lesson/notebook/uni-extra/ej-oye";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Ondas y Electromagnetismo";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uoye3-${slug}`, setId: "oye3-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uoye3-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_OYE3: ExerciseDoubts[] = [
  ejercicio(0, "carga", [
    ["¿Por qué 4 y 6 se suman primero?", [["Vemos que entre ellas no hay ningún nudo: están en serie.", r`4 + 6 = 10\,\Omega`]], "Después esa rama de 10 Ω queda en paralelo con la otra."],
    ["¿Por qué se restan las pilas?", [["Recorremos la malla y una sube donde la otra baja.", r`25 - 15 = 10\,\text{V}`]], "Gana la de 25 V y marca el sentido."],
    ["¿Sale lo mismo por arriba?", [["Vamos de B a A subiendo la pila de 25 V y cayendo en 5 Ω.", r`25 - 5 \cdot 0{,}5 = 22{,}5`]], "Sí: por los dos caminos da 22,5 V."],
    ["¿Por qué no influye el condensador en I?", [["En régimen estacionario no le llega ni le sale carga, así que miramos su rama como cortada."]], "Tiene tensión, pero no deja pasar corriente."],
  ]),
  ejercicio(1, "tresramas", [
    ["¿Por qué sale R/2?", [["Dos resistencias iguales en paralelo nos dan la mitad.", r`\dfrac{1}{R_p} = \dfrac{2}{R}`]], "Hay dos caminos iguales, cuesta la mitad pasar."],
    ["¿Cómo sé que las pilas empujan igual?", [["Recorremos la malla en horario y en las dos pasamos de − a +."]], "Las dos suman: 2ε."],
    ["¿Por qué M está por encima de L?", [["La corriente va de M a L por la resistencia central y sabemos que baja en ese sentido."]], "El extremo por el que entra la corriente es el de más potencial."],
    ["¿Y las resistencias de abajo?", [["No llevan corriente, así que no les ponemos caída.", r`I R_p = 0`]], "Están, pero no cambian el potencial."],
    ["¿Qué armadura es positiva?", [["Comparamos potenciales respecto a L y vemos que la de la derecha está más alta.", r`V_L + \dfrac{7\varepsilon}{3}`]], "La del lado de la pila."],
  ]),
  ejercicio(2, "serieC", [
    ["¿Por qué la pila de abajo a la derecha no cuenta?", [["Desde ella solo se llega al condensador C_3, así que no podemos cerrar un camino con corriente."]], "Sin vuelta cerrada no hay corriente."],
    ["¿Por qué son 4R?", [["Contamos las resistencias de la única malla: una arriba, dos a la derecha y una abajo.", r`4R`]], "Todas están en serie."],
    ["¿Por qué se suma ε y 2IR?", [["Vamos de B a A y subimos en las dos resistencias y en la pila de arriba.", r`2 \cdot \dfrac{\varepsilon}{4R} R = \dfrac{\varepsilon}{2}`]], "Las tres subidas se acumulan."],
    ["¿Por qué el pequeño tiene más tensión?", [["Con la misma carga, dividimos entre una capacidad menor.", r`V = \dfrac{Q}{C}`]], "Menos capacidad, más voltios."],
  ]),
  ejercicio(3, "dielectrico", [
    ["¿Qué significa estacionario aquí?", [["Suponemos que ha pasado tiempo suficiente y los condensadores ya están cargados."]], "Por su rama no pasa corriente."],
    ["¿Por qué 2ε más ε menos ε?", [["Miramos cada pila en sentido horario: dos empujan y la de arriba frena.", r`2\varepsilon + \varepsilon - \varepsilon = 2\varepsilon`]], "Queda un empuje neto de 2ε."],
    ["¿De dónde sale el 2/3?", [["Repartimos la tensión al revés que las capacidades.", r`\dfrac{C_2}{C_1 + C_2} = \dfrac{2}{3}`]], "El de capacidad C se lleva dos tercios."],
    ["¿Por qué se conserva la carga?", [["Las armaduras quedan aisladas y no tenemos por dónde mover carga."]], "Sin batería manda Q."],
    ["¿Por qué multiplica y no divide?", [["El dieléctrico debilita el campo y nos deja la misma carga con menos voltios.", r`C = \varepsilon_r C_0`]], "La capacidad crece en el factor 3."],
    ["¿Por qué no cambia V_2?", [["En C_2 no hemos tocado ni su carga ni su capacidad.", r`V_2 = \dfrac{Q}{2C}`]], "Sus voltios son los de antes."],
  ]),
  ejercicio(4, "transitorio", [
    ["¿Por qué desaparecen resistencias?", [["Vemos que un condensador descargado no tiene tensión, y lo que está en paralelo con él tampoco."]], "La corriente se va por el cable y evita esa resistencia."],
    ["¿Por qué no basta con sumar todo?", [["Las ramas que salen de N están en paralelo, así que primero las agrupamos.", r`\dfrac{50}{3}\,\Omega`]], "Solo sumamos directamente lo que va en serie."],
    ["¿Qué pasa con la rama de 50 Ω?", [["El condensador de 20 µF ya está cargado y vemos esa rama cortada."]], "Por los 50 Ω no pasa nada."],
    ["¿Por qué la corriente es menor al final?", [["Ahora contamos resistencias que antes estaban puenteadas.", r`165 > \dfrac{320}{3}`]], "Más resistencia con la misma batería, menos corriente."],
  ]),
  ejercicio(5, "lineas", [
    ["¿Por qué baja en R y sube en la pila?", [["En R vamos con la corriente y en la pila pasamos de − a +."]], "Son dos reglas independientes."],
    ["¿Por qué ahora sube en R?", [["I_2 va de D a B y nosotros caminamos de B a D, así que subimos."]], "Contra corriente se sube."],
    ["¿Por qué se cancelan las pilas?", [["Restamos dos expresiones que tienen +ε.", r`\varepsilon - \varepsilon = 0`]], "Aportan lo mismo a las dos líneas."],
    ["¿Puede salir negativo?", [["Si 3RI_1 supera a V, obtenemos un valor negativo."]], "Significa que D queda por encima de C."],
  ]),
  ejercicio(6, "pilas", [
    ["¿Por qué la pila central no da corriente?", [["Lo que entrase en B tendría que salir por una rama con condensador, y no podemos."]], "Una pila sin camino cerrado solo aporta su salto."],
    ["¿Por qué una pila resta?", [["Al recorrer en horario, en la de abajo a la derecha pasamos de + a −."]], "Se opone al sentido elegido."],
    ["¿Por qué se suma IR?", [["Caminamos de izquierda a derecha y la corriente viene de frente.", r`I R = \dfrac{\varepsilon}{2}`]], "Contra corriente el potencial sube."],
    ["¿Cómo sé el signo de la pila central?", [["Miramos su placa larga: nos queda del lado de M."]], "M está ε por encima de B."],
    ["¿No falta la R de la rama A–B?", [["Multiplicamos R por una corriente nula.", r`0 \cdot R = 0`]], "Sin corriente no hay salto."],
  ]),
  ejercicio(7, "rombo", [
    ["¿Por qué se usa la carga?", [["Con Q y C sacamos la tensión, que también es la de la resistencia en paralelo."]], "Es el dato que desbloquea la rama de arriba."],
    ["¿Toda la corriente pasa por R_2?", [["El condensador no toma corriente, así que los 10 A que van por 10 Ω seguimos viéndolos en R_2."]], "Sí: las dos están en serie para la corriente."],
    ["¿Por qué no uso la pila aquí?", [["Todavía no sabemos R_1; empezamos por la rama que conocemos entera."]], "Los 175 V salen solo de la rama de abajo."],
    ["¿Por qué las dos ramas tienen 175 V?", [["Vemos que las dos unen los mismos nudos L y D, así que comparten tensión."]], "Están en paralelo."],
    ["¿Por qué se suman?", [["En el nudo L repartimos lo que llega de la pila.", r`I = 10 + 5`]], "Lo que entra sale."],
    ["¿De dónde sale 15R_1?", [["Es la caída en R_1, por la que pasa toda la corriente que hemos sumado.", r`15 R_1 = 120\,\text{V}`]], "Dividimos 120 entre 15."],
  ]),
  ejercicio(8, "dospilas", [
    ["¿Por qué puedo reducir la rama derecha?", [["Las dos de 2R unen los mismos puntos y las juntamos en una de valor R."]], "Luego va en serie con la otra R."],
    ["¿Por qué salen iguales?", [["Encontramos en las dos ramas la misma pila y la misma resistencia total.", r`2R`]], "Son ramas gemelas."],
    ["¿Qué ecuación uso en el nudo?", [["Sumamos lo que entra en N_1 y lo igualamos a lo que baja por R."]], "El condensador no cuenta: su corriente es cero."],
    ["¿Y si hubiera salido negativa?", [["Entenderíamos que la corriente va al revés de la flecha."]], "Aquí las dos salen positivas."],
    ["¿Por qué no es C por ε?", [["Entre N_1 y N_2 solo tenemos media fem, porque el resto cae en la rama."]], "La tensión es la de los nudos, no la de la pila."],
  ]),
  ejercicio(9, "serie", [
    ["¿Por qué se suman las corrientes?", [["En paralelo repartimos la corriente de la batería entre las ramas."]], "La batería da 12 mA."],
    ["¿No sale un número enorme?", [["Multiplicamos miliamperios por kiloohmios y los prefijos se compensan.", r`10^{-3} \cdot 10^{3} = 1`]], "Sale directamente en voltios."],
    ["¿Cuál es la mayor?", [["Con la misma tensión, vemos que la de menos corriente es la mayor."]], "La de 2 mA vale 120 kΩ."],
    ["¿Por qué ahora se suman?", [["En serie las atravesamos una detrás de otra."]], "La equivalente pasa de 20 a 220 kΩ."],
    ["¿Por qué tan poca corriente?", [["Comparamos resistencias: ahora es once veces mayor.", r`\dfrac{220}{20} = 11`]], "Con la misma batería, once veces menos."],
  ]),
  ejercicio(10, "interruptores", [
    ["¿Y la R, dónde está?", [["Con el 1 abierto, un extremo de R queda suelto y no la contamos."]], "No lleva corriente."],
    ["¿Por qué se deja en fracción?", [["Así operamos después sin redondear."]], "1/300 A son unos 3,3 mA."],
    ["¿Por qué desaparecen los 50 Ω?", [["El interruptor 2 pone un cable entre sus extremos y la corriente nos la llevamos por él."]], "Una resistencia puenteada no cuenta."],
    ["¿Por qué uso 1/300 aquí?", [["El enunciado nos dice que el amperímetro marca lo mismo."]], "Es la corriente de la rama de 300 Ω."],
    ["¿Cómo sé la corriente total?", [["A los 1,5 V les quitamos el voltio del paralelo y dividimos entre 100.", r`\dfrac{0{,}5}{100}`]], "Son 5 mA."],
    ["¿Por qué se restan corrientes?", [["En el paralelo repartimos la total entre 300 Ω y R.", r`5 - 3{,}33 = 1{,}67\,\text{mA}`]], "Por R pasa la mitad que por 300 Ω: vale el doble."],
  ]),
  ejercicio(11, "alambres", [
    ["¿Por qué 10 elevado a −3?", [["Tomamos el radio, la mitad de 2 mm, y lo pasamos a metros."]], "1 mm son 10⁻³ m."],
    ["¿Dónde se ha ido π?", [["Al multiplicar las resistencias por la sección, lo simplificamos.", r`\dfrac{3}{\pi} \cdot \pi \cdot 10^{-6}`]], "Por eso J no lleva π."],
    ["¿Por qué el segundo tiene el doble?", [["Con la misma J, multiplicamos por una ρ doble."]], "El doble de campo y de tensión."],
    ["¿Por qué ahora E es igual?", [["Los dos tienen la misma tensión y la misma longitud, así que dividimos lo mismo."]], "E no depende del material si fijamos V y L."],
    ["¿Depende J del diámetro?", [["En paralelo dividimos E entre ρ y no aparece la sección."]], "No: el diámetro cambia I, no J."],
  ]),
  ejercicio(12, "cargarc", [
    ["¿Cómo paso las unidades?", [["Escribimos todo en ohmios y faradios."]], "Así sale en segundos."],
    ["¿Y la carga inicial?", [["Partimos de un condensador descargado."]], "Vale cero, igual que la corriente final."],
    ["¿Cuánto es 1 − 1/e?", [["Lo calculamos.", String.raw`1 - e^{-1} \approx 0{,}632`]], "Es el 63 %."],
    ["¿Cómo despejo t?", [["Aislamos la exponencial y tomamos logaritmos.", String.raw`e^{-t/2} = 0{,}1`]], "De ahí t = 2 ln 10."],
  ]),
  ejercicio(13, "descarga", [
    ["¿Cuánto es un megaohmio?", [["Usamos 10 elevado a 6 ohmios."]], "El producto da segundos."],
    ["¿Por qué V sigue la misma ley?", [["Dividimos la carga entre C.", String.raw`V = q / C`]], "Son proporcionales."],
    ["¿Depende de R?", [["Comparamos el principio y el final."]], "No: R solo cambia el tiempo que tarda."],
  ]),
  ...dudasExtra(EJ_OYE, "oye3-ejercicios", 14, "Ingeniería; Ondas y Electromagnetismo"),
];

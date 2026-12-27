import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca1-${slug}`, setId: "qca1-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uqca1-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI1: ExerciseDoubts[] = [
  ejercicio(0, "hierro", [
    ["¿Por qué el óxido es Fe₂O₃?", [["Cruzamos las cargas del hierro(III) y del óxido.", r`2 \cdot 3 = 3 \cdot 2`]], "Dos hierros y tres oxígenos dejan el compuesto neutro."],
    ["¿Por qué divido el oxígeno entre 32?", [["El oxígeno gaseoso va en moléculas de dos átomos, así que usamos su masa doble.", r`2 \cdot 16 = 32`]], "Un mol de O₂ pesa 32 g."],
    ["¿Por qué no es limitante el oxígeno, si hay menos gramos?", [["Comparamos para cuántas veces de reacción da cada uno.", r`0{,}670 < 1{,}042`]], "El hierro da para menos veces: se acaba antes."],
    ["¿De dónde sale 3/4?", [["Miramos los coeficientes: 3 de oxígeno por cada 4 de hierro.", r`2{,}679 \cdot \dfrac{3}{4} = 2{,}009`]], "Esos son los moles de O₂ gastados."],
    ["¿Por qué parto del hierro y no del oxígeno?", [["Calculamos el producto con lo que se acaba.", r`4\ \mathrm{Fe} \rightarrow 2\ \mathrm{Fe_2O_3}`]], "Con el oxígeno saldría un óxido que no se puede formar."],
    ["¿Es normal un rendimiento tan bajo?", [["Dividimos lo obtenido entre lo máximo posible.", r`\dfrac{80}{214{,}3} = 0{,}373`]], "Sí: la lámina solo se ha oxidado en parte."],
  ]),
  ejercicio(1, "carbonato", [
    ["¿Cómo sé las fórmulas?", [["Juntamos calcio 2+ con dos cloruros, y dos sodios con el carbonato 2−."]], "Salen CaCl₂ y Na₂CO₃."],
    ["¿Por qué no uso directamente los gramos?", [["Las partículas reaccionan una a una, así que las contamos en moles.", r`n = \dfrac{m}{M}`]], "Los gramos no dicen cuántas partículas hay."],
    ["¿Por qué divido entre 1?", [["Los dos tienen coeficiente 1: comparamos directamente los moles."]], "El que tiene menos moles es el limitante."],
    ["¿De dónde salen los moles de carbonato de calcio?", [["Sale un mol por cada mol de limitante, así que usamos 0,00857.", r`0{,}00857 \cdot 100{,}1 = 0{,}857`]], "Ese es el máximo precipitado."],
    ["¿Y si el precipitado no está bien seco?", [["Pesaríamos también agua y nos saldría un rendimiento más alto del real."]], "Por eso se seca antes de pesar."],
  ]),
  ejercicio(2, "antimonio", [
    ["¿Por qué hay un 6 delante del cloro?", [["Necesitamos 12 átomos de Cl para 4 SbCl₃, y van de dos en dos.", r`6 \cdot 2 = 4 \cdot 3`]], "Por eso son 6 moléculas de Cl₂."],
    ["¿De dónde sale 487,2?", [["Multiplicamos la masa atómica del antimonio por los 4 átomos.", r`4 \cdot 121{,}8 = 487{,}2`]], "Es la masa molar de Sb₄."],
    ["¿Por qué divido el cloro entre 6?", [["Cada vez que ocurre la reacción gastamos 6 moles de cloro."]], "El cociente dice para cuántas veces hay."],
    ["¿Por qué no sobra 0,0222 mol?", [["No podemos restar moles sin la proporción: gastamos 1 de Sb₄ por cada 6 de Cl₂.", r`\dfrac{0{,}02817}{6} = 0{,}004695`]], "Solo se gastan 0,004695 mol de Sb₄."],
    ["¿Qué es 228,3?", [["Sumamos un antimonio y tres cloros.", r`121{,}8 + 3 \cdot 35{,}5 = 228{,}3`]], "Es la masa molar de SbCl₃."],
    ["¿Puedo dividir entre los gramos de reactivo?", [["No: dividimos producto obtenido entre producto teórico."]], "El rendimiento compara la misma sustancia."],
  ]),
  ejercicio(3, "cobre", [
    ["¿Por qué hay 2 ácidos?", [["Un azufre acaba en el sulfato y otro en el SO₂: necesitamos dos."]], "Uno hace de ácido y el otro oxida al cobre."],
    ["¿Por qué multiplico por 0,95?", [["Quitamos el 5 % inerte y nos queda el cobre que reacciona.", r`100 - 5 = 95\ \%`]], "Las impurezas no entran en la reacción."],
    ["¿Por qué multiplico por la densidad?", [["Pasamos el volumen a masa de disolución y después tomamos el 98 %.", r`20{,}0 \cdot 1{,}836 = 36{,}72\ \mathrm{g}`]], "La densidad convierte mL en gramos."],
    ["¿Cómo gana el ácido si casi hay los mismos moles?", [["Nos hacen falta dos de ácido por cada cobre.", r`2 \cdot 0{,}3965 = 0{,}793 > 0{,}3672`]], "No llega el ácido."],
    ["¿Por qué son 0,1836 mol de sulfato?", [["Tomamos la mitad de los moles de ácido.", r`\dfrac{0{,}3672}{2} = 0{,}1836`]], "La ecuación da 1 sulfato por cada 2 ácidos."],
  ]),
  ejercicio(4, "claus", [
    ["¿Cómo se ajusta con S₈?", [["Ponemos 8 H₂S para tener 8 azufres, 8 aguas para los hidrógenos y contamos el oxígeno.", r`4 \cdot 2 = 8`]], "Hacen falta 4 O₂."],
    ["¿Por qué H₂S pesa 34?", [["Sumamos dos hidrógenos y un azufre.", r`2 + 32 = 34`]], "Son 34 g/mol."],
    ["¿Por qué el limitante no es el O₂?", [["Vemos que el H₂S da para menos veces.", r`0{,}110 < 0{,}391`]], "Sobra oxígeno."],
    ["¿Dónde se aplica el 98 %?", [["Lo aplicamos al producto, después del cálculo teórico.", r`28{,}24 \cdot 0{,}98 = 27{,}7`]], "Recogemos un 2 % menos de azufre."],
    ["¿El 98 % no cambia lo que sobra?", [["Aquí tomamos la convención habitual: el limitante se consume entero y parte del producto se pierde."]], "Así sobran 35,9 g; 14,1 g son los gastados."],
  ]),
  ejercicio(5, "aluminio", [
    ["¿Por qué paréntesis en Al(NO₃)₃?", [["El aluminio es 3+, así que necesitamos tres nitratos."]], "El paréntesis repite todo el ion."],
    ["¿Qué son las condiciones normales?", [["Tenemos 0 °C y 1 atm, donde un mol de gas ocupa 22,4 L."]], "Por eso dividimos el volumen entre 22,4."],
    ["¿Por qué divido entre 2 y 3?", [["Dividimos cada reactivo entre su coeficiente."]], "El cociente menor señala al limitante."],
    ["¿Sobran gramos o moles?", [["Restamos en moles y al final pasamos a gramos.", r`0{,}04703 \cdot 34{,}1 = 1{,}60`]], "Piden gramos: 1,60 g."],
    ["¿Por qué se divide entre 2?", [["Sacamos un Al₂S₃ por cada dos nitratos.", r`\dfrac{0{,}02817}{2} = 0{,}01408`]], "Esos son los moles de producto."],
    ["¿Por qué no sale 94,3 %?", [["Si redondeamos antes a 2,12 nos cambia la última cifra."]], "Conviene redondear solo al final."],
  ]),
  ejercicio(6, "horno", [
    ["¿Por qué 3 CO?", [["Quitamos 3 oxígenos al óxido y cada CO se lleva uno."]], "Salen 3 CO₂ y 2 Fe."],
    ["¿Cómo paso toneladas a gramos?", [["Multiplicamos por un millón.", r`1{,}55\ \mathrm{t} = 1{,}55 \cdot 10^6\ \mathrm{g}`]], "Después dividimos entre la masa molar."],
    ["¿Por qué no uso 22,4?", [["El gas está a 700 K, no en condiciones normales, así que aplicamos la ecuación completa."]], "22,4 L solo vale a 0 °C y 1 atm."],
    ["¿Por qué gana el CO?", [["Repartimos sus moles entre 3 y queda mucho menos que el óxido."]], "Se acaba el gas."],
    ["¿Por qué 2/3?", [["Obtenemos 2 hierros por cada 3 monóxidos."]], "Son los coeficientes de la ecuación."],
    ["¿Multiplico o divido por 0,85?", [["Obtenemos menos que lo teórico, así que multiplicamos."]], "Salen 110,4 kg."],
  ]),
  ejercicio(7, "esteárico", [
    ["¿De dónde salen 12/44 y 2/18?", [["Tomamos la parte de C en el CO₂ y la de H en el agua."]], "12 de cada 44 g son C; 2 de cada 18 g son H."],
    ["¿Por qué no saco el O del CO₂?", [["El CO₂ lleva oxígeno del aire, así que restamos a la muestra."]], "Solo la diferencia es del compuesto."],
    ["¿Deben sumar 100?", [["Sumamos 76,1; 12,7 y 11,2 y nos da 100."]], "Es una buena comprobación."],
    ["¿Qué masas atómicas uso?", [["Dividimos entre 12, 1 y 16."]], "Son moles de átomos, no de moléculas."],
    ["¿Por qué sale 9,02 y no 9?", [["Arrastramos redondeos, así que tomamos el entero."]], "Una desviación de centésimas es redondeo."],
    ["¿De dónde sale 142?", [["Sumamos la masa de C₉H₁₈O.", r`9 \cdot 12 + 18 + 16 = 142`]], "Cabe dos veces en 284."],
    ["¿Por qué 26 y no 27 O₂?", [["Contamos 54 oxígenos a la derecha y restamos los 2 del ácido.", r`\dfrac{54 - 2}{2} = 26`]], "Faltan 52 átomos: 26 moléculas."],
  ]),
  ejercicio(8, "bario", [
    ["¿Por qué puedo restar a 100?", [["Solo tenemos Ba, N y O, así que entre los tres suman 100 %."]], "El oxígeno es el 36,78 %."],
    ["¿Por qué en 100 g?", [["Así leemos cada porcentaje como gramos."]], "La fórmula no depende de la muestra."],
    ["¿Cómo sé que es un nitrato?", [["Vemos 2 N y 6 O: podemos agruparlos en dos NO₃."]], "BaN₂O₆ es Ba(NO₃)₂."],
    ["¿Por qué precipita AgCl?", [["Intercambiamos los iones: el cloruro de plata no se disuelve."]], "La otra sal queda en disolución."],
    ["¿De dónde salen 208 y 170?", [["Sumamos las masas atómicas de cada fórmula.", r`137 + 71 = 208; \quad 108 + 14 + 48 = 170`]], "Son las masas molares."],
    ["¿Por qué no es limitante el AgNO₃?", [["Necesitamos 0,0150 mol y tenemos 0,01706."]], "Sobra nitrato de plata."],
    ["¿Por qué multiplico por 2?", [["Gastamos dos de plata por cada uno de bario."]], "Se gastan 0,0150 mol."],
    ["¿Por qué 143,5?", [["Sumamos plata y cloro.", r`108 + 35{,}5 = 143{,}5`]], "Es la masa molar de AgCl."],
    ["¿Qué masa de A doy?", [["Distinguimos la máxima posible de la que corresponde al rendimiento medido."]], "Conviene escribir las dos y decir cuál es cuál."],
  ]),
  ejercicio(9, "cromo", [
    ["¿Por qué restar 0,0012?", [["Quitamos el vapor de mercurio, porque la presión total lo incluye y no es N₂."]], "Es tan pequeño que casi no cambia nada."],
    ["¿Por qué multiplico por 28?", [["Contamos dos átomos de 14 en cada molécula de N₂."]], "Así tenemos la masa de nitrógeno."],
    ["¿Dónde está el hidrógeno?", [["Lo encontramos entero en el agua.", r`\dfrac{2}{18} \cdot 0{,}475`]], "De cada 18 g de agua, 2 son de H."],
    ["¿Qué hago con el 68,41 %?", [["Tomamos esa parte de la masa del óxido."]], "El resto del óxido es oxígeno, que sale en el paso siguiente."],
    ["¿Por qué no sumo el O del óxido y del agua?", [["Podríamos, pero restar a la muestra es más directo."]], "Quedan 0,739 g de O."],
    ["¿Son moles de N o de N₂?", [["Contamos átomos, así que dividimos entre 14."]], "La fórmula cuenta átomos."],
    ["¿Puedo redondear 3,5 a 4?", [["No redondeamos un medio: multiplicamos todo por 2."]], "Queda Cr₂N₂H₈O₇."],
  ]),
  ejercicio(10, "nitrico", [
    ["¿De dónde sale 63?", [["Sumamos H, N y tres O.", r`1 + 14 + 48 = 63`]], "Es la masa molar del ácido."],
    ["¿Tengo que pasar a litros?", [["Usamos mL en los dos volúmenes y nos sale en mL."]], "Basta con no mezclar unidades."],
  ]),
  ejercicio(11, "sulfurico", [
    ["¿Por qué paso 250 mL a litros?", [["La molaridad la medimos en moles por litro.", r`250\ \mathrm{mL} = 0{,}250\ \mathrm{L}`]], "Así salen moles."],
    ["¿Qué gramos son estos?", [["Son los de ácido puro que necesitamos."]], "Todavía falta contar el agua que trae el bote."],
    ["¿Por qué divido entre 0,95?", [["Necesitamos más masa del bote que de ácido puro, así que dividimos."]], "Salen 51,62 g de disolución."],
    ["¿Divido o multiplico por la densidad?", [["Para pasar de masa a volumen dividimos.", r`V = \dfrac{m}{d}`]], "Son 28,2 mL."],
    ["¿Por qué el ácido sobre el agua?", [["Al mezclar desprendemos mucho calor y el agua lo absorbe mejor si está en exceso."]], "Al revés puede salpicar."],
  ]),
  ...dudasExtra(EJ_QUI, "qca1-ejercicios", 12, "Ingeniería; Química"),
];

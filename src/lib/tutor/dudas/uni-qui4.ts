import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;

/** [pregunta, frase, cuenta, conclusión]; una por paso, en orden. */
type D = [string, string, string, string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca4-${slug}`,
  setId: "qca4-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, say, tex, result], k) => {
    const steps: DoubtStep[] = [{ say, ...(tex ? { tex } : {}) }];
    const doubt: Doubt = { id: `uqca4-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI4: ExerciseDoubts[] = [
  ejercicio(0, "densidad", [
    ["¿De dónde sale la densidad?", "Cambiamos n por la masa entre la masa molar.", r`n = \dfrac{m}{M}`, "Después juntamos m y V, que es la densidad."],
    ["¿Por qué no uso 30?", "Contamos la temperatura desde el cero absoluto.", r`30 + 273 = 303`, "Con 30 saldría una densidad diez veces mayor."],
    ["¿Por qué salen g/L?", "Miramos las unidades que quedan al simplificar.", r`\dfrac{\text{atm} \cdot \text{g/mol}}{\text{atm} \cdot \text{L/mol}} = \text{g/L}`, "Gramos por cada litro."],
  ]),
  ejercicio(1, "masa-densidad", [
    ["¿Me falta el volumen?", "Usamos la densidad, que ya es masa por cada litro.", "", "No hace falta fijar ningún volumen."],
    ["¿Es siempre 273?", "Sumamos 273 para pasar de grados Celsius a kelvin.", r`27 + 273 = 300`, "El valor más fino, 273,15, no cambia el resultado."],
    ["¿Qué gas puede ser?", "Comparamos con masas molares conocidas.", r`\text{CO}_2 = 44{,}0\,\text{g/mol}`, "Encaja con el dióxido de carbono, aunque no lo demuestra."],
  ]),
  ejercicio(2, "comprimir", [
    ["¿Por qué no aparece n?", "Tachamos n porque no entra ni sale gas.", "", "Es la misma cantidad en los dos estados."],
    ["¿Puedo dejar °C aquí?", "Dividimos temperaturas, así que necesitamos kelvin.", r`\dfrac{400}{300} \ne \dfrac{127}{27}`, "Con grados Celsius el cociente sería otro."],
    ["¿Tiene sentido que suba?", "Comprimimos y calentamos, y las dos cosas suben la presión.", r`2{,}0 \cdot 2{,}5 \cdot 1{,}33 \approx 6{,}7`, "Sí: los dos efectos se multiplican."],
  ]),
  ejercicio(3, "llave", [
    ["¿Por qué 5,0 L?", "Sumamos los dos recipientes porque el gas se reparte por ambos.", r`2{,}0 + 3{,}0 = 5{,}0`, "Con la llave abierta es un solo volumen."],
    ["¿No hace falta R?", "Mantenemos la temperatura y los moles, así que basta con presión por volumen.", r`P_1V_1 = P_2V_2`, "R y T se simplifican."],
    ["¿Por qué sumo?", "Aplicamos la ley de Dalton: cada gas aporta su presión.", "", "La total es la suma de las parciales."],
    ["¿Por qué salen iguales?", "Comparamos los moles: presión por volumen vale lo mismo.", r`3{,}0 \cdot 2{,}0 = 2{,}0 \cdot 3{,}0 = 6{,}0`, "Hay los mismos moles de cada gas."],
  ]),
  ejercicio(4, "metano", [
    ["¿Qué masa molar uso?", "Sumamos las masas de los átomos de cada molécula.", r`\text{CH}_4 = 12 + 4 = 16`, "Cada gas tiene la suya."],
    ["¿Uso los 10 L para cada uno?", "Damos a cada gas todo el volumen del recipiente.", "", "Los gases no se reparten el sitio."],
    ["¿Puedo usar una regla de tres?", "Vemos que las presiones van como los moles.", r`\dfrac{0{,}300}{0{,}200} = \dfrac{0{,}738}{0{,}492}`, "Sí, a igual volumen y temperatura."],
    ["¿Hay otra forma?", "Podemos meter todos los moles de golpe.", r`\dfrac{0{,}500 \cdot 0{,}082 \cdot 300}{10{,}0} = 1{,}23`, "Sale lo mismo y sirve de comprobación."],
    ["¿Qué es el % en volumen?", "Miramos qué parte de los moles es de cada gas.", r`\dfrac{0{,}200}{0{,}500} = 0{,}40`, "A la misma presión y temperatura, volumen y moles van a la par."],
    ["¿Por qué en masa cambia tanto?", "Comparamos gramos, y el etano pesa casi el doble por molécula.", "", "Por eso gana peso en la composición en masa."],
  ]),
  ejercicio(5, "tres-gases", [
    ["¿El helio es He o He_2?", "Tomamos He, átomos sueltos, con 4 g/mol.", "", "Los gases nobles no forman moléculas de dos átomos."],
    ["¿Para qué suponer algo falso?", "Comparamos esa presión con el tope para saber si cabe.", r`24{,}6 \gg 0{,}035`, "Es la prueba de la condensación."],
    ["¿Desaparecen los 5 mol?", "Pasamos casi todos a líquido; en el gas quedan muy pocos.", r`n = \dfrac{0{,}0351 \cdot 5{,}0}{0{,}082 \cdot 300} \approx 0{,}0071`, "De 5 mol solo unos 0,007 son vapor."],
    ["¿De dónde salen 9,84 y 14,76?", "Calculamos cada gas en los 5 litros.", r`\dfrac{2{,}00 \cdot 0{,}082 \cdot 300}{5{,}0} = 9{,}84`, "Con 3 mol sale 14,76 atm."],
    ["¿Cuentan los moles de líquido?", "Contamos solo lo que está en el gas, por eso usamos presiones.", "", "El líquido no forma parte de la mezcla gaseosa."],
    ["¿Puedo decir que el agua no está?", "La mantenemos: su presión es pequeña pero no es cero.", "", "Siempre que hay líquido hay vapor."],
  ]),
  ejercicio(6, "masa-agua", [
    ["¿Por qué divido entre 760?", "Pasamos los mmHg a atm para poder restar.", r`\dfrac{20}{760} \approx 0{,}026`, "Las dos presiones deben ir en la misma unidad."],
    ["¿Y los 34,8 mL?", "Pasamos a litros porque R va en atm y litros.", r`34{,}8\,\text{mL} = 0{,}0348\,\text{L}`, "Con mililitros saldrían mil veces más moles."],
    ["¿Peso también el agua?", "Secamos el gas antes de pesarlo, así que la masa es solo suya.", "", "Por eso restamos el vapor en los moles."],
  ]),
  ejercicio(7, "sodio", [
    ["¿El total no es 1,00 de H_2?", "Restamos el vapor de agua que acompaña al hidrógeno.", "", "Arriba de la probeta hay dos gases."],
    ["¿Por qué 0,246?", "Pasamos los 246 mL a litros.", r`246\,\text{mL} = 0{,}246\,\text{L}`, "Es la unidad que pide R."],
    ["¿Por qué multiplico por 2?", "Leemos la reacción: gastamos dos sodios por cada molécula de hidrógeno.", "", "Los moles de sodio son el doble."],
  ]),
  ejercicio(8, "humedad", [
    ["¿Por qué moles del agua entera?", "Suponemos primero que toda se evapora.", "", "Luego comprobamos si es posible."],
    ["¿Qué significa P supuesta?", "Calculamos la presión que habría si todo fuera gas.", "", "Solo vale si no supera la de vapor."],
    ["¿Por qué paso a mmHg?", "Comparamos con la presión de vapor, que viene en mmHg.", "", "Las dos deben ir en la misma unidad."],
    ["¿Es como la humedad relativa?", "Comparamos la presión real con la máxima posible.", "", "Sí: para agua en aire es la misma idea."],
    ["¿Y por debajo de 4,34 L?", "Mantenemos la presión en el tope y aparece líquido.", "", "Ya no vale presión por volumen para el vapor."],
  ]),
  ejercicio(9, "so2", [
    ["¿Por qué no resto nada?", "Nos dan los moles del gas seco, así que calculamos directamente su presión.", "", "Se resta cuando lo que se mide es la total."],
    ["¿Por qué está saturado?", "Tenemos agua líquida en contacto con el gas.", "", "Con líquido presente, el vapor llega a su tope."],
    ["¿Qué presión se mide?", "Sumamos gas y vapor: el manómetro nota los dos.", "", "La presión del recipiente es 0,365 atm."],
    ["¿No se evapora más agua?", "Usamos que el enunciado deja fuera el agua líquida.", "", "Sin líquido, el vapor solo se reparte en más volumen."],
    ["¿Depende de cuánto SO_2 haya?", "Miramos solo el vapor de agua y su tope.", "", "No: el grado es cosa del vapor."],
  ]),
  ejercicio(10, "hgo", [
    ["¿Por qué 2 por 216,6?", "Obtenemos un mol de oxígeno por cada dos de óxido.", r`10{,}0 / 216{,}6 = 0{,}04617`, "Y la mitad de eso es oxígeno."],
    ["¿El mercurio cuenta en el gas?", "Dejamos fuera el mercurio porque es líquido.", "", "Solo nos interesa el oxígeno."],
    ["¿Por qué restar el agua?", "Burbujeamos el gas en agua y sale saturado.", "", "Parte del 1 atm es vapor."],
    ["¿No uso la presión total?", "Usamos la del oxígeno con los moles del oxígeno.", "", "Cada gas con su presión; el volumen es común."],
    ["¿Por qué se multiplican por V?", "Aplicamos a cada gas presión por volumen constante.", "", "No hay líquido que añada ni quite vapor."],
    ["¿Puedo usar 1 atm de una vez?", "Podemos aplicar Boyle a la total porque nada condensa.", r`\dfrac{1{,}00 \cdot 0{,}599}{10{,}0} = 0{,}0599`, "Sale lo mismo."],
    ["¿Es lo mismo que la fracción molar?", "Comparamos con la presión de vapor, no con la total.", "", "No: la saturación mira el tope del vapor."],
  ]),
  ejercicio(11, "boyle", [
    ["¿Por qué 736,2?", "Quitamos el vapor de los 760 mmHg.", "", "Lo que queda es nitrógeno."],
    ["¿Cómo sé que no condensa el N_2?", "Trabajamos muy lejos de las condiciones en que se licúa.", "", "Es un gas permanente a 25 °C."],
    ["¿Por qué no se multiplica el agua por 4?", "Comprimimos un vapor que ya estaba en el tope.", "", "No puede subir: condensa."],
    ["¿Qué es P_v por el cambio de V?", "Restamos los moles que caben al final de los que había.", r`n = \dfrac{P_v V}{RT}`, "Con la misma presión de vapor, la diferencia va con el volumen."],
    ["¿Ocupa sitio el agua líquida?", "Despreciamos su volumen: son unas décimas de mililitro.", "", "No cambia las presiones."],
  ]),
  ejercicio(12, "o2-co2", [
    ["¿Qué M tiene el CO_2?", "Sumamos un carbono y dos oxígenos.", r`12 + 32 = 44`, "44,0 g/mol."],
    ["¿Por qué 298?", "Pasamos 25 °C a kelvin.", r`25 + 273 = 298`, "La temperatura no cambia en todo el problema."],
    ["¿Dónde está el % en volumen?", "Multiplicamos la fracción molar por cien.", "", "17,7 % de oxígeno y 82,3 % de dióxido."],
    ["¿Cómo sé que satura?", "Entramos en contacto con agua líquida, así que se evapora hasta el tope.", "", "Por eso sumamos 0,0313 atm."],
    ["¿De dónde salen 0,611 y 2,83?", "Multiplicamos las iniciales por el cociente de volúmenes.", r`0{,}407 \cdot \dfrac{3{,}0}{2{,}0} = 0{,}611`, "Los gases secos solo cambian de volumen."],
    ["¿Todo el agua es vapor?", "Contamos solo la que cabe en 2 litros; el resto es líquido.", "", "El líquido no entra en la masa del gas."],
    ["¿Qué masa total uso?", "Sumamos los tres gases presentes.", r`1{,}60 + 10{,}2 + 0{,}046 = 11{,}85`, "El agua líquida queda fuera."],
  ]),
  ejercicio(13, "etanol", [
    ["¿Por qué 135,3 y no 78,8?", "Usamos la presión de vapor de la temperatura inicial, 40 °C.", "", "Cada estado con su temperatura."],
    ["¿Por qué 7600?", "Pasamos las 10 atm a mmHg.", r`10{,}0 \cdot 760 = 7600`, "Así restamos en la misma unidad."],
    ["¿Por qué con el N_2?", "Elegimos el gas cuyos moles no cambian.", "", "El etanol pierde moles al condensar."],
    ["¿Por qué es el máximo?", "Calculamos el vapor con la presión en su tope.", r`P = \dfrac{78{,}8}{760} = 0{,}1037`, "Más etanol no cabe como gas."],
    ["¿Cómo demuestro que condensa?", "Comparamos los moles que había con los que caben.", r`4{,}76 > 0{,}417`, "Sobran 4,34 mol, que son líquido."],
    ["¿Suman 1?", "Comprobamos sumando las dos fracciones.", r`0{,}0104 + 0{,}9896 = 1`, "Sí; el líquido no cuenta."],
  ]),
  ...dudasExtra(EJ_QUI, "qca4-ejercicios", 14, "Ingeniería; Química"),
];

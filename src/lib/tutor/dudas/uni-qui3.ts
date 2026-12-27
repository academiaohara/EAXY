import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
/** Química; Tema 3: dudas de los ejercicios, una por paso. */
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca3-${slug}`, setId: "qca3-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uqca3-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI3: ExerciseDoubts[] = [
  ejercicio(0, "cuatro", [
    ["¿Por qué el bromo no tiene dipolo?", [["Comparamos los dos átomos: atraen igual los electrones.", r`\mathrm{Br - Br}`]], "Sin diferencia de atracción no hay polos fijos."],
    ["¿Por qué PH₃ no es plana?", [["Contamos los pares alrededor del P.", r`3 \text{ enlaces} + 1 \text{ libre}`], ["Con 4 pares, el libre nos empuja los enlaces hacia abajo."]], "Queda una pirámide y los dipolos no se anulan."],
    ["¿Por qué no hay puentes con el fósforo?", [["Buscamos H unido a F, O o N."], ["Vemos que el P no está en esa lista: es más grande y poco electronegativo."]], "Solo nos queda London y dipolo-dipolo."],
    ["¿Se quitan las otras fuerzas al haber puente?", [["Las sumamos todas: la nube sigue dando London."]], "HF tiene las tres; la que manda es el puente de H."],
    ["Si el enlace C-F es muy polar, ¿por qué es apolar?", [["Sumamos los cuatro dipolos como flechas."], ["En un tetraedro nos quedan compensados entre sí."]], "El momento total es cero."],
  ]),
  ejercicio(1, "puentes", [
    ["¿Qué es un puente de hidrógeno?", [["Lo vemos como una atracción entre el H de una molécula y un par libre de F, O o N de otra."]], "No es un enlace dentro de la molécula."],
    ["¿Qué H del metanol cuenta?", [["Miramos solo el que está sobre el oxígeno.", r`\mathrm{CH_3 - O - H}`]], "Los tres del carbono no sirven."],
    ["¿No basta con que haya oxígeno?", [["Vemos que en el éter el O está entre dos carbonos.", r`\mathrm{CH_3 - O - CH_3}`], ["Necesitamos además un H sobre F, O o N."]], "Sin ese H no hay puentes entre moléculas de éter."],
    ["¿Cuántos H del amoniaco sirven?", [["Contamos tres, todos unidos al N."]], "Basta con uno para que haya puentes."],
    ["¿Por qué el carbono no vale?", [["Vemos que el C y el H atraen casi igual los electrones."]], "El H no queda con carga positiva apreciable."],
  ]),
  ejercicio(2, "halogenos", [
    ["¿Cómo sé que son apolares?", [["Vemos dos átomos iguales en cada molécula."]], "Reparten los electrones por igual."],
    ["¿De dónde salen 34 y 106?", [["Sumamos los números atómicos.", r`2 \cdot 17 = 34; \quad 2 \cdot 53 = 106`]], "Son los electrones de cada molécula."],
    ["¿Es por la masa?", [["Nos fijamos en la nube: más electrones se deforman mejor."]], "La masa crece a la vez, pero la causa es la polarizabilidad."],
    ["¿Por qué comparar los electrones aquí?", [["Contamos los de cada una.", r`6 + 4 = 10; \quad 8 + 2 = 10`]], "Como empatan en London, la diferencia la hacen los puentes de H."],
    ["¿Se rompe el enlace O-H al hervir?", [["Separamos moléculas enteras."]], "Solo se vencen los puentes entre ellas."],
  ]),
  ejercicio(3, "grupo16", [
    ["¿Por qué no es el menor, si pesa menos?", [["Vemos que los puentes de H pesan más que la diferencia de tamaño."]], "Por eso rompe la tendencia del grupo."],
    ["¿Y sus dipolos no cuentan?", [["Vemos que las tres son angulares y polares."], ["Vemos que la polaridad baja de H₂S a H₂Te, pero London crece más."]], "Manda el número de electrones."],
    ["¿Por qué queda tan abajo el H₂?", [["Contamos solo 2 electrones y ningún polo."]], "Casi no se atraen entre sí."],
    ["¿Hay que saber esos números?", [["Los usamos para comprobar; el orden se justifica con las fuerzas."]], "En la respuesta bastan el orden y el porqué."],
  ]),
  ejercicio(4, "parejas", [
    ["¿Son polares?", [["Los cuatro dipolos nos quedan compensados en el tetraedro."]], "Las dos son apolares."],
    ["¿Cómo cuento los electrones?", [["Sumamos números atómicos.", r`6 + 4 = 10; \quad 14 + 4 = 18`]], "Más electrones, London más intensas."],
    ["HCl tiene más electrones, ¿por qué hierve antes?", [["Comparamos la fuerza que añade HF: el puente de H."]], "Ese puente pesa más que la diferencia de London."],
    ["¿BeF₂ no es molécula?", [["A temperatura ambiente lo encontramos como sólido en red, con enlaces muy polares."]], "En el examen lo tratamos como iónico."],
    ["¿Y si NCl₃ es polar?", [["Lo es, pero lo seguimos viendo formado por moléculas sueltas."]], "Ninguna fuerza entre moléculas alcanza a la de una red iónica."],
  ]),
  ejercicio(5, "nombres", [
    ["¿SiO₂ no es como el CO₂?", [["Vemos que el CO₂ son moléculas; en SiO₂ cada Si se une a 4 O sin fin."]], "Por eso el cuarzo funde altísimo."],
    ["¿Cómo sé que es iónico?", [["Juntamos un metal y un no metal muy distintos."]], "El potasio cede un electrón al bromo."],
    ["¿No tiene el I₂ enlaces covalentes?", [["Sí, dentro de la molécula; en el cristal nos importa lo que une moléculas."]], "Entre moléculas solo hay London."],
    ["¿Qué son los electrones libres?", [["Imaginamos los de valencia compartidos por todo el metal."]], "Se mueven y conducen."],
    ["¿Por qué KBr sólido no conduce?", [["Sus iones los vemos sujetos en la red."]], "Fundido o disuelto ya se mueven."],
  ]),
  ejercicio(6, "celdas", [
    ["¿Por qué 1/8?", [["Contamos los cubos que se tocan en un vértice: son 8."]], "Cada uno se queda con una octava parte."],
    ["¿El del centro se comparte?", [["Lo tenemos totalmente dentro del cubo."]], "Cuenta entero."],
    ["¿Por qué no son 14 átomos?", [["Dibujamos 14 bolas: 8 y 6."], ["Contamos solo la porción de cada una que queda dentro.", r`1 + 3 = 4`]], "Pertenecen 4."],
  ]),
  ejercicio(7, "volatiles", [
    ["¿Más presión de vapor, más fuerzas?", [["Al revés: si vemos que escapan muchas moléculas, es que se atraen poco."]], "Fuerzas débiles, mucha presión de vapor."],
    ["¿El éter no tiene oxígeno?", [["Lo tiene, pero no le vemos ningún H unido."]], "No forma puentes entre sus moléculas."],
    ["¿Puedo saberlo sin las temperaturas?", [["Ordenamos por volatilidad: el que más vapor da llega antes a 760."]], "El más volátil hierve primero."],
    ["¿No es distinta para cada líquido?", [["A la misma temperatura sí; al hervir nos referimos a cada uno en su punto de ebullición."]], "Ahí todas igualan la presión exterior."],
  ]),
  ejercicio(8, "hidracina", [
    ["¿Por qué importa comparar con 1 atm?", [["Vemos así si a 1 atm hay zona líquida."]], "Como el triple está debajo, a 1 atm funde y hierve."],
    ["¿Hace falta escala?", [["Respetamos solo el orden de temperaturas y presiones."]], "Es un diagrama cualitativo con los valores escritos."],
    ["¿Dónde empieza esa curva?", [["La llevamos desde bajas presiones y temperaturas."]], "Termina en el punto triple."],
    ["¿Por qué hacia la derecha?", [["Al apretar favorecemos la fase densa, aquí el sólido."]], "Por eso a más presión funde más tarde."],
    ["¿Por qué acaba la curva en C?", [["Más allá no distinguimos líquido de gas."]], "Es el fluido supercrítico."],
    ["¿Cómo defino el punto triple?", [["Lo describimos como el único par p y T con las tres fases a la vez."]], "Sobre cada curva hay dos fases; en él, tres."],
  ]),
  ejercicio(9, "recorridos", [
    ["¿Importa que sean 40 atm?", [["Miramos la temperatura: está muy por debajo de la de fusión."]], "A esa presión sigue siendo sólido."],
    ["¿Por qué no sublima al calentar?", [["Vemos que 40 atm está muy por encima del punto triple."]], "Se cruzan la curva de fusión y la de vaporización."],
    ["¿Cruzo la curva sólido-líquido?", [["No: en vertical nos encontramos la curva sólido-gas."]], "Al cruzarla el sólido pasa a vapor."],
    ["¿Y si fueran 100 °C?", [["A 100 °C y 100 atm seguimos por encima de la curva líquido-gas."]], "También sería líquido."],
    ["¿Solo en el punto triple?", [["Allí tenemos además sólido."]], "Líquido y vapor conviven en toda la curva."],
  ]),
  ejercicio(10, "co2", [
    ["¿Qué cambia si el triple está sobre 1 atm?", [["Trazamos la línea de 1 atm y solo corta la curva sólido-gas."]], "A 1 atm no puede haber líquido."],
    ["¿Qué es la sublimación normal?", [["La leemos como la temperatura a la que sublima a 1 atm."]], "Aquí, −78,5 °C."],
    ["¿Dónde va la línea de 1 atm?", [["La ponemos por debajo del punto triple."]], "Por eso cruza la curva de sublimación."],
    ["¿Para qué sirve el dato de 67 atm?", [["Nos da otro punto de la curva líquido-gas, cerca del crítico."]], "Ayuda a trazarla."],
    ["¿Qué es el fluido supercrítico?", [["Lo encontramos por encima de la T y la p críticas."]], "Una sola fase con rasgos de líquido y de gas."],
    ["¿Cómo consigo CO₂ líquido?", [["Subimos la presión por encima de 5,11 atm, sin pasar de 31 °C. A 25 °C necesitamos 67 atm."]], "Por eso se guarda en botellas a presión."],
  ]),
  ejercicio(11, "hielo", [
    ["¿Puedo usar el mismo esquema que antes?", [["Sí, pero cambiamos la inclinación de la fusión."]], "El resto del dibujo es igual."],
    ["¿Por qué el agua es distinta?", [["El hielo flota: nos dice que es menos denso que el líquido."]], "Sus puentes de H dejan una estructura abierta."],
    ["¿Por qué funde al apretar?", [["Favorecemos la fase que ocupa menos, el líquido."]], "Al subir en vertical se cruza la curva de fusión."],
    ["¿Hervir sin calentar?", [["Bajamos la presión exterior hasta la presión de vapor a 25 °C.", r`p_v \approx 24\,\text{mmHg}`]], "Hervir solo exige igualar las dos presiones."],
  ]),
  ...dudasExtra(EJ_QUI, "qca3-ejercicios", 12, "Ingeniería; Química"),
];

import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (id: string, question: string, pasos: [string, string?][], result: string): DoubtSection[] => [
  { at: 2, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })), result)] },
];

export const DUDAS_TEMA_1: TestDoubts = {
  "qca1-formula-sal": en("qca1-fs", "¿Por qué el paréntesis?", [["Repetimos todo el ion sulfato tres veces.", r`\mathrm{(SO_4)_3}`], ["Contamos así 3 azufres y 12 oxígenos."]], "El paréntesis multiplica a todo lo de dentro."),
  "qca1-moles-atomos": en("qca1-ma", "¿Por qué por 4?", [["Miramos el subíndice del oxígeno.", r`\mathrm{H_2SO_4}`], ["Multiplicamos los moles de ácido por él.", r`0{,}5 \cdot 4 = 2`]], "Cada molécula aporta 4 átomos."),
  "qca1-porcentaje": en("qca1-po", "¿Por qué no es 25 %?", [["Contamos 1 átomo de 4, pero eso es en número."], ["Comparamos masas, y el N pesa 14 veces más que el H.", r`\dfrac{14}{17}`]], "El porcentaje pedido es en masa."),
  "qca1-empirica": en("qca1-em", "¿Y si k no sale entero?", [["Revisamos la empírica y la masa de la fórmula."], ["Admitimos solo pequeñas desviaciones por redondeo."]], "k siempre es un número entero."),
  "qca1-combustion": en("qca1-co", "¿Por qué 2 en el agua?", [["Vemos dos H en cada molécula de agua.", r`\mathrm{H_2O}`], ["Doblamos los moles de agua.", r`2 \cdot 0{,}4 = 0{,}8`]], "Así obtenemos moles de átomos de H."),
  "qca1-propano": en("qca1-pr", "¿Qué significa «como máximo»?", [["Suponemos combustión completa y sin pérdidas."], ["Obtenemos entonces la masa teórica."]], "Es la que da un rendimiento del 100 %."),
  "qca1-riqueza": en("qca1-ri", "¿Cuándo aplico la riqueza?", [["La aplicamos a la masa de muestra, antes de pasar a moles."], ["Multiplicamos por 0,80.", r`125 \cdot 0{,}80 = 100`]], "Solo reacciona lo puro."),
  "qca1-limitante": en("qca1-li", "¿No debería limitar el que tiene menos moles?", [["Tenemos menos nitrógeno, pero cada molécula gasta tres de hidrógeno y nos lo agota."], ["Necesitaríamos 12 mol de hidrógeno y tenemos 9.", r`4 \cdot 3 = 12 > 9`]], "Manda el cociente con el coeficiente."),
  "qca1-claus": en("qca1-cl", "¿De dónde sale 0,441?", [["Gastamos 4 moles de oxígeno por cada 8 de sulfuro.", r`0{,}882 \cdot \dfrac{4}{8} = 0{,}441`], ["Lo pasamos a gramos.", r`0{,}441 \cdot 32 = 14{,}1`]], "Restando a 50 quedan 35,9 g."),
  "qca1-hierro": en("qca1-hi", "¿De dónde sale 214,3?", [["Sacamos 1 óxido por cada 2 hierros.", r`2{,}679 \cdot \dfrac{1}{2} = 1{,}339`], ["Multiplicamos por 160.", r`1{,}339 \cdot 160 = 214{,}3`]], "Es el óxido teórico."),
  "qca1-saturada": en("qca1-sa", "¿Pasa con todos los solutos?", [["Vemos lo contrario en los gases: al calentar se disuelven menos."], ["Hablamos por eso de la mayoría de los sólidos."]], "La frase falla porque dice que nunca admite más."),
  "qca1-diluir": en("qca1-di", "¿Puedo dejar los mL?", [["Usamos la misma unidad en los dos volúmenes."], ["Nos sale el volumen inicial también en mL.", r`V_1 = 12{,}5\ \mathrm{mL}`]], "No hace falta pasar a litros."),
  "qca1-comercial": en("qca1-cm", "¿Por qué 1190 g?", [["Tomamos 1 litro, que son 1000 mL."], ["Multiplicamos por la densidad.", r`1000 \cdot 1{,}19 = 1190`]], "Es la masa de un litro de disolución."),
};

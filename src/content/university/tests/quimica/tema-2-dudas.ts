import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const r = String.raw;
const en = (at: number, id: string, question: string, pasos: [string, string?][], result: string): DoubtSection => ({
  at, doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, ...(tex ? { tex } : {}) })), result)],
});

export const DUDAS_TEMA_2: TestDoubts = {
  "qca2-neutrones": [en(2, "qca2-neutrones-d", "¿Qué cambia al ionizar?", [["Solo movemos electrones.", r`Z = 24`], ["Los protones y los neutrones no cambian."]], "El núcleo queda igual.")],
  "qca2-subcapa": [en(2, "qca2-subcapa-d", "¿Qué valores toma m?", [["Recorremos de −l a +l.", r`-1, 0, 1`], ["Contamos un orbital por cada valor."]], "Tres valores, tres orbitales.")],
  "qca2-energia": [en(2, "qca2-energia-d", "¿Y si empataran?", [["Miramos entonces n.", r`3p < 4s`], ["Los dos suman 4, así que comparamos la capa.", r`3+1 = 4+0`]], "Gana en energía el de n mayor.")],
  "qca2-estano": [en(2, "qca2-estano-d", "¿Por qué no la 4d?", [["Miramos la n más alta.", r`n = 5`], ["La 4d queda una capa por dentro."]], "La 4d está llena y es de una capa interior.")],
  "qca2-isoelectronicos": [en(2, "qca2-isoelectronicos-d", "¿Qué significa isoelectrónico?", [["Contamos los electrones de cada especie.", r`N_{e} = Z - q`], ["Comparamos los resultados entre sí."]], "Tienen el mismo número de electrones.")],
  "qca2-radio": [en(2, "qca2-radio-d", "¿Por qué encoge hacia la derecha?", [["Añadimos protones sin añadir capas."], ["Los electrones exteriores notan más carga."]], "El núcleo atrae más y el átomo encoge.")],
  "qca2-fluoruro": [en(2, "qca2-fluoruro-d", "¿Y con un catión?", [["Quitamos electrones y queda menos repulsión.", r`r(Na^{+}) < r(Na)`], ["A veces perdemos además una capa entera, como en el sodio."]], "El catión es menor.")],
  "qca2-ionizacion": [en(2, "qca2-ionizacion-d", "¿Qué relación tiene con el radio?", [["Arrancamos peor un electrón cercano.", r`r \downarrow \Rightarrow E_{i} \uparrow`], ["Un electrón lejano lo soltamos con menos energía."]], "A menor radio, mayor energía de ionización.")],
  "qca2-tamano": [en(2, "qca2-tamano-d", "¿Por qué el Se²⁻ es el mayor?", [["Contamos una capa más.", r`n = 4`], ["Los demás iones tienen dos o tres capas."]], "El número de capas pesa más que la carga.")],
  "qca2-metalico": [en(2, "qca2-metalico-d", "¿Por qué conducen?", [["Tenemos cargas que pueden moverse."], ["Los cationes no se desplazan: están fijos en la red."]], "Son los electrones libres de la red.")],
  "qca2-mismo-enlace": [en(2, "qca2-mismo-enlace-d", "¿Cuál es molécula?", [["Buscamos enlaces covalentes."], ["El cloruro de calcio es una red de iones."]], "Son moléculas el CO₂ y el H₂S; el CaCl₂, no.")],
  "qca2-octeto": [en(2, "qca2-octeto-d", "¿Quién puede ampliar?", [["Miramos si está en el tercer periodo o más abajo."], ["En el segundo periodo solo caben 8 electrones."]], "El S sí; el N y el C, no.")],
  "qca2-polar": [en(2, "qca2-polar-d", "¿Y el CH₄?", [["Sumamos cuatro dipolos en un tetraedro.", r`\vec{\mu} = 0`], ["Los cuatro son iguales y están repartidos con simetría."]], "Se anulan: es apolar.")],
  "qca2-so2": [en(2, "qca2-so2-d", "¿Es polar?", [["Sumamos dos dipolos que forman ángulo.", r`\vec{\mu} \ne 0`], ["Solo se anularían si la molécula fuera lineal."]], "Sí: los dos dipolos no se anulan.")],
};

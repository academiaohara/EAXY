import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const B01_DOUBTS: Pages = [
  [d("ion", "¿Por qué un catión tiene menos electrones?", "Porque se han quitado electrones; los protones no se tocan.", "Con carga 2+ hay dos electrones menos que protones.")],
  [d("ml", "¿Cuántos valores de m hay?", "Van de −l a +l, de uno en uno.", "Son 2l + 1 valores, uno por orbital.")],
  [d("caben", "¿Cuántos electrones caben?", "Dos en cada orbital, con espines opuestos.", "Una subcapa p tiene 3 orbitales: caben 6.")],
  [d("d", "¿Qué letra va con cada l?", "0 es s, 1 es p, 2 es d y 3 es f.", "La l nunca llega a valer n.")],
];
export const B02_DOUBTS: Pages = [
  [d("cuatro", "¿Por qué el 4s va antes que el 3d?", "Porque se llena antes la subcapa con menor n + l.", "4s suma 4 y 3d suma 5.")],
  [d("valencia", "¿La subcapa d cuenta como valencia?", "En los grupos principales, no: solo la s y la p de la última capa.", "En el estaño, la 4d está llena y queda dentro.")],
  [d("catm", "Al ionizar un metal de transición, ¿qué sale antes?", "Primero los electrones del ns, después los del (n − 1)d.", "Manda la capa más externa.")],
  [d("pista", "No sé por dónde empezar", "El neón ya está puesto: faltan 6 electrones.", "Llena en orden y reparte los p antes de emparejar.")],
];
export const B03_DOUBTS: Pages = [
  [d("zef", "¿Qué es la carga nuclear efectiva?", "La atracción del núcleo que de verdad nota el electrón exterior.", "Los electrones interiores la tapan en parte.")],
  [d("noble", "¿Por qué cuesta tanto arrancar a un gas noble?", "Tiene la capa completa y la mayor carga efectiva de su periodo.", "Quitar un electrón rompe una configuración muy estable.")],
  [d("iso", "¿Qué son isoelectrónicos?", "Especies con el mismo número de electrones.", "Entre ellas, la de más protones es la más pequeña.")],
  [d("orden", "¿Y si dos tendencias chocan?", "Primero mira las capas; después, los protones.", "Con los valores medidos hay excepciones, sobre todo en la afinidad.")],
  [d("pista", "¿En qué me fijo?", "Sitúa los cuatro en la tabla.", "Arriba y a la derecha están los pequeños.")],
];
export const B04_DOUBTS: Pages = [
  [d("fe", "¿Y si hay un metal y un no metal?", "En estos problemas se toma como iónico.", "KCl, KBr, CaCl₂ son ejemplos.")],
  [d("mol", "¿Por qué el KBr no es una molécula?", "Porque es una red de iones sin parejas fijas.", "KBr solo dice la proporción: un K⁺ por cada Br⁻.")],
  [d("fuerte", "¿Un enlace covalente es débil?", "No. Lo débil es lo que une una molécula con otra.", "Al hervir el agua no se rompe ningún enlace O−H.")],
];
export const B05_DOUBTS: Pages = [
  [d("ion", "¿Cómo cuento en un ion?", "Sumamos un electrón por cada carga negativa y restamos uno por cada positiva.", "SO₄²⁻ tiene 6 + 24 + 2 = 32.")],
  [d("centro", "¿Qué átomo va en el centro?", "El menos electronegativo, y nunca el hidrógeno.", "En NOCl te dicen que es el N.")],
  [d("oct", "¿Quién puede pasar del octeto?", "Los átomos del tercer periodo en adelante: P, S, Cl…", "C, N, O y F no pasan de 8.")],
  [d("cf", "¿La suma de las cargas formales?", "Tiene que dar la carga de la especie.", "En una molécula neutra, cero.")],
  [d("pista", "¿Cuántos electrones reparto?", "Los de valencia del carbono y de los dos oxígenos.", "Comprueba el octeto de los tres átomos.")],
];
export const B06_DOUBTS: Pages = [
  [d("doble", "¿Un doble enlace cuenta dos?", "No: cuenta como una sola zona de electrones.", "Por eso el CO₂ es lineal.")],
  [d("nombre", "¿El par libre entra en el nombre?", "No: empuja, pero la forma se nombra solo con los átomos.", "El NH₃ es piramidal, no tetraédrico.")],
  [d("ion2", "¿Un ion puede ser polar?", "En los exámenes se pide la polaridad de las moléculas.", "En un ion basta con dar Lewis y geometría.")],
  [d("orden", "¿Por dónde empiezo?", "Siempre por el Lewis: sin él no sabes cuántos pares libres hay.", "Después cuentas zonas alrededor del átomo central.")],
  [d("pista", "¿Cuántos pares libres tiene el S?", "Haz el recuento de electrones de valencia.", "Lo que no está en enlaces ni en los F se queda en el S.")],
];

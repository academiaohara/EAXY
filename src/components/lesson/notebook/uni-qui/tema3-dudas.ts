/** Química; Tema 3: dudas de las lecciones, una lista por hoja. */
import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const C01_DOUBTS: Pages = [
  [d("rompe", "¿Al hervir se rompe la molécula?", "No. Se separan unas moléculas de otras; cada una queda entera.", "El vapor de agua sigue siendo H₂O: no aparecen H₂ ni O₂.")],
  [d("todas", "¿Las moléculas polares también tienen London?", "Sí. London está en todas las moléculas.", "Las polares suman además el dipolo-dipolo.")],
  [d("fon", "¿Vale cualquier molécula con H y F?", "No. El H tiene que estar unido directamente a F, O o N.", "En CH₃F el H está unido al C: no hay puentes de hidrógeno.")],
  [d("polar", "¿Cómo sé si es polar?", "Se mira la geometría: si los dipolos de los enlaces no se anulan, es polar.", "Con pares libres en el átomo central o átomos distintos alrededor, lo normal es que sea polar.")],
  [d("pista", "¿Por dónde empiezo?", "Busca primero H unido a F, O o N. Si no hay, decide si la molécula es polar.", "Una molécula simétrica es apolar aunque sus enlaces sean polares.")],
];

export const C02_DOUBTS: Pages = [
  [d("masa", "¿Por qué más masa hierve más alto?", "Lo que importa es que hay más electrones y la nube se deforma mejor.", "A eso se le llama polarizabilidad; la masa crece a la vez.")],
  [d("agua", "¿Por qué el agua se sale de la tendencia?", "Porque forma puentes de hidrógeno, mucho más fuertes que las fuerzas de sus compañeros.", "Cada molécula de agua puede unirse con varias vecinas.")],
  [d("ionico", "¿Y si una sustancia es iónica?", "Va por delante de todas las moleculares: hay que separar iones.", "Los enlaces iónicos son mucho más fuertes que las fuerzas entre moléculas.")],
  [d("justificar", "¿Qué escribo para justificar?", "El tipo de sustancia, las fuerzas de cada una y cuál es más intensa.", "Sin la fuerza nombrada, el orden no está justificado.")],
  [d("pista2", "¿Por dónde empiezo?", "Separa primero la sustancia que no está formada por moléculas.", "Después compara las moléculas: puentes de H, polaridad y número de electrones.")],
];

export const C03_DOUBTS: Pages = [
  [d("conduce", "¿Por qué el iónico no conduce en sólido?", "Sus iones están fijos en la red.", "Al fundirlo o disolverlo pueden moverse y ya conduce.")],
  [d("diamante", "¿El diamante no es una molécula?", "No: es una red de átomos unidos con enlaces covalentes.", "Para fundirlo hay que romper esos enlaces; por eso funde tan alto.")],
  [d("octavo", "¿De dónde sale el 1/8?", "Un vértice lo tocan 8 cubos a la vez.", "De cada átomo del vértice, a nuestra celda solo le toca una octava parte.")],
  [d("celda", "¿Hay que contar también las caras ocultas?", "Sí: el cubo tiene 6 caras, se vean o no.", "Y 8 vértices.")],
  [d("pista3", "¿Qué dato mirar primero?", "La conducción: en sólido, fundido o nunca.", "Después la dureza y la temperatura de fusión.")],
];

export const C04_DOUBTS: Pages = [
  [d("cerrado", "¿Depende de cuánto líquido haya?", "No. Mientras quede líquido, la presión de vapor es la misma.", "Solo depende de la sustancia y de la temperatura.")],
  [d("hervir", "¿Puede hervir el agua a menos de 100 °C?", "Sí, si la presión exterior es menor que 1 atm.", "Hierve cuando la presión de vapor iguala la exterior.")],
  [d("menisco", "¿Por qué el mercurio se curva al revés?", "Sus átomos se atraen entre sí más que al vidrio.", "Gana la cohesión y el menisco queda convexo.")],
  [d("calc", "¿Y si aumenta la temperatura?", "Sube la presión de vapor y bajan la viscosidad y la tensión superficial.", "Las moléculas se mueven más y se escapan con más facilidad de sus vecinas.")],
];

export const C05_DOUBTS: Pages = [
  [d("linea", "¿Qué hay sobre una línea?", "Dos fases a la vez, en equilibrio.", "En el punto triple conviven las tres.")],
  [d("agua5", "¿Por qué el agua se inclina al revés?", "Porque el hielo es menos denso que el agua líquida.", "Al apretar se favorece la fase más densa, que en este caso es el líquido.")],
  [d("horizontal", "¿Qué significa moverse en horizontal?", "Cambiar la temperatura sin cambiar la presión.", "En vertical cambia la presión a temperatura constante.")],
  [d("normal", "¿Qué es un punto de ebullición normal?", "La temperatura a la que hierve a 1 atm.", "Es el corte de la línea de 1 atm con la curva líquido-gas.")],
  [d("pista5", "¿Cómo cambio p sin cambiar T?", "El punto solo puede moverse en vertical.", "Mira qué curva queda debajo del punto A.")],
];

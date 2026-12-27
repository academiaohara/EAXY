/** Ondas y Electromagnetismo; Tema 6: dudas de las lecciones (una lista por hoja). */

import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const F01_DOUBTS: Pages = [
  [d("normal", "¿Qué es la normal?", "Es la flecha perpendicular a la superficie de la espira.", "Si la espira está en el papel, la normal sale o entra en el papel.")],
  [d("signo", "¿Importa qué normal elijo?", "No: cambia el signo del flujo y también el sentido positivo de la corriente.", "El resultado físico, el sentido real de la corriente, sale igual.")],
  [d("fuera", "¿Por qué no cuenta toda la espira?", "Porque fuera del solenoide largo el campo es prácticamente nulo.", "Donde B = 0 no se suma nada al flujo.")],
  [d("n-vueltas", "¿Cuándo multiplico por N?", "Cuando el flujo se pide en una bobina de N espiras: cada una recoge el mismo.", "No confundas N, espiras de la bobina, con n, espiras por metro del solenoide.")],
  [d("pista", "No me sale el ángulo", "El flujo es el máximo multiplicado por cos θ.", "Busca cuándo ese factor vale un medio.")],
];

export const F02_DOUBTS: Pages = [
  [d("menos", "¿Qué hace el signo menos?", "Recuerda la ley de Lenz: la fem se opone al cambio.", "En la práctica se calcula el módulo y el sentido se decide aparte.")],
  [d("inducido", "¿Qué campo es el inducido?", "El que crea la propia corriente inducida.", "No es el campo exterior; puede ir a favor o en contra de él.")],
  [d("frena", "¿Por qué se frena el imán?", "La espira se comporta como otro imán que se opone al movimiento.", "Así la energía de la corriente sale de la que pierde el imán.")],
  [d("orden", "¿Qué hago primero?", "Escribe el flujo en función del tiempo y después deriva.", "El sentido se decide al final, mirando si el flujo crece o decrece.")],
  [d("pista", "¿Cómo lo pienso?", "En cada espira, mira si el flujo crece, decrece o no cambia.", "Después decide qué campo debe crear la corriente y usa la mano derecha.")],
];

export const F03_DOUBTS: Pages = [
  [d("campo-fijo", "Si B no cambia, ¿por qué hay fem?", "Porque cambia el área, y por tanto el flujo.", "Faraday habla del flujo, no solo del campo.")],
  [d("potencial", "¿No va la corriente de más a menos potencial?", "Fuera de la pila sí; dentro de ella va al revés.", "La varilla es la pila: la corriente sale por su extremo positivo.")],
  [d("energia", "¿De dónde sale la energía?", "Del trabajo que se hace al empujar la varilla.", "Sin empujar, la fuerza magnética la frenaría.")],
  [d("longitud", "¿Qué L pongo?", "La del trozo de varilla comprendido entre los dos raíles.", "Lo que sobresale no forma parte del circuito.")],
  [d("pista", "No sé hacia dónde moverla", "Haz el producto v × B con la mano derecha.", "El extremo hacia el que apunta queda a más potencial.")],
];

export const F04_DOUBTS: Pages = [
  [d("dentro", "Se mueve, ¿y no hay fem?", "Entera dentro de un campo uniforme, su flujo es siempre el mismo.", "Sin cambio de flujo no hay fem.")],
  [d("resistencia", "¿Por qué cambia R?", "Porque el hilo que forma el bucle es cada vez más corto.", "R es proporcional a la longitud del hilo.")],
  [d("producto", "¿Cuándo derivo un producto?", "Cuando B y el área dependen del tiempo a la vez.", "Si uno es constante, su término desaparece.")],
  [d("antes", "¿Puedo sustituir el instante antes?", "No: primero deriva y después sustituye.", "Si sustituyes antes, derivas un número y sale cero.")],
  [d("pista", "¿Qué comparo?", "La fem de cada una es B por ℓ por v, con ℓ el lado que corta el borde.", "Mira cuáles cruzan el borde y cuál está entera dentro.")],
];

export const F05_DOUBTS: Pages = [
  [d("entrante", "¿Cómo sé que es entrante?", "Pulgar según la corriente del hilo; los dedos rodean el hilo.", "A la derecha de un hilo que sube, los dedos entran en el papel.")],
  [d("franjas", "¿Por qué franjas paralelas al hilo?", "Porque en ellas la distancia al hilo es la misma.", "Así B es constante en cada franja.")],
  [d("ln", "¿De dónde sale el logaritmo?", "De integrar dr entre r.", "La primitiva de 1 / r es ln r.")],
  [d("limites", "¿Qué límites pongo?", "La distancia del lado cercano y la del lejano, medidas desde el hilo.", "No desde el borde de la espira.")],
  [d("pista", "¿Por dónde empiezo?", "El logaritmo vale ln 2 cuando el cociente vale 2.", "Busca la distancia d que hace (d + b) / d = 2.")],
];

export const F06_DOUBTS: Pages = [
  [d("cadena", "¿Qué es la regla de la cadena aquí?", "Se deriva respecto a d y se multiplica por dd/dt, que es la velocidad.", "Por eso aparece v en la fem.")],
  [d("visto", "¿Horaria vista desde dónde?", "Desde donde miras el dibujo.", "Vista desde detrás sería la contraria.")],
  [d("arriba-abajo", "¿Por qué se anulan arriba y abajo?", "En cada punto de arriba hay otro debajo con el mismo B y corriente contraria.", "Sus fuerzas son iguales y opuestas.")],
  [d("fuerza-cero", "¿Y si la corriente es constante y la espira está quieta?", "Entonces no hay corriente inducida ni fuerza.", "Sin cambio de flujo, i = 0.")],
  [d("pista", "No sé por dónde empezar", "Primero decide si el flujo crece o decrece al alejarse.", "La fuerza total intenta impedir ese movimiento.")],
];

export const F07_DOUBTS: Pages = [
  [d("horizontal", "¿Por qué ahora las franjas son horizontales?", "Porque B solo cambia con y.", "Una franja horizontal tiene una sola altura.")],
  [d("t-fijo", "¿La t no se integra?", "No: se integra en el espacio con el tiempo congelado.", "Después se deriva respecto a t.")],
  [d("lados", "¿Por qué se integra en los lados verticales?", "Porque a lo largo de ellos cambia la altura y con ella B.", "Aun así, los dos lados se compensan.")],
  [d("orden", "¿Derivo o integro primero?", "Integra primero en el espacio y deriva al final.", "La fuerza necesita además la corriente i.")],
];

export const F08_DOUBTS: Pages = [
  [d("l", "¿L depende de la corriente?", "No: solo de la geometría y del número de espiras.", "Si I se duplica, el flujo también.")],
  [d("cual-area", "¿Uso a o b?", "El área donde hay campo, que es la del solenoide: radio a.", "Por eso b no aparece en M.")],
  [d("max", "¿Cuándo es máxima la corriente?", "Cuando el condensador está descargado.", "En ese instante toda la energía está en la bobina.")],
  [d("toroide", "¿Qué cambia en un toroide?", "B depende de la distancia al eje y el flujo se integra.", "Sale un logaritmo, como con el hilo.")],
  [d("pista", "¿Qué cuenta en M?", "Mira la fórmula M = μ₀ n N π a².", "Solo dos de los tres botones cambian el resultado.")],
];
export const F09_DOUBTS: Pages = [
  [d("salto", "¿Por qué no salta la corriente?", "Haría infinita la fem autoinducida.", "Por eso justo después vale lo mismo que antes.")],
  [d("fem", "¿Qué signo lleva L dI/dt?", "Es una caída de tensión en el sentido de la corriente creciente.", "Se opone al cambio.")],
  [d("energia", "¿Dónde está la energía?", "En el campo magnético de la bobina.", "Vale LI²/2.")],
  [d("tau", "¿Por qué L/R y no LR?", "Con más resistencia la corriente final es menor y se alcanza antes.", "Henrio entre ohmio da segundo.")],
  [d("pista", "Dame una pista", "El 63 % llega cuando t = τ.", "Busca R con L/R = 0,25 s.")],
];
export const F10_DOUBTS: Pages = [
  [d("eficaz", "¿Qué es el valor eficaz?", "La amplitud dividida entre √2.", "Es el que da la misma potencia en continua.")],
  [d("fase", "¿Quién adelanta?", "Con φ positivo la corriente va retrasada: manda la bobina.", "Con φ negativo manda el condensador.")],
  [d("suma", "¿Por qué no sumo R + X_L + X_C?", "Las tensiones no están en fase.", "Se suman como vectores.")],
  [d("potencia", "¿La bobina gasta energía?", "En promedio no: la guarda y la devuelve.", "Solo disipa la resistencia.")],
  [d("pista", "Dame una pista", "En resonancia X_L = X_C.", "Calcula 1 entre la raíz de LC.")],
];

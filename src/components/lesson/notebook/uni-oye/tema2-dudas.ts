import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const B01_DOUBTS: Pages = [
  [d("dentro", "¿Por qué la carga se va fuera?", "Las cargas del mismo signo se repelen y se alejan todo lo que pueden.", "La superficie es lo más lejos que llegan sin salir del metal.")],
  [d("flujo", "¿Qué tiene que ver Gauss aquí?", "El flujo por una superficie es la carga encerrada entre ε₀.", "Si en toda la superficie E = 0, el flujo es cero y la carga encerrada también.")],
  [d("orden", "¿Qué cara calculo primero?", "La interior: depende solo de lo que hay en el hueco.", "La exterior recoge lo que falta hasta la carga total del conductor.")],
  [d("pista-reto", "Dame una pista", "Mira primero qué encierra una Gauss metida en el metal.", "Después haz que las dos caras sumen lo que tiene la corteza.")],
];
export const B02_DOUBTS: Pages = [
  [d("menos", "¿Por qué B queda con −2Q fuera?", "B tiene −3Q en total y ya hay −Q en su cara interior.", "La carga de un conductor aislado solo se reparte entre sus caras.")],
  [d("signo", "¿Qué significa el campo negativo?", "Que apunta hacia el centro, al revés que el vector radial.", "Lo provoca una carga encerrada negativa.")],
  [d("max", "¿Por qué unas caras dividen entre r y otras entre su radio?", "Dentro de una cara esférica su potencial es constante, el de su superficie.", "Fuera de ella se comporta como una carga puntual en el centro.")],
  [d("suma", "¿Puedo integrar E en vez de sumar?", "Sí: V(r) es la integral de E desde r hasta el infinito, y sale lo mismo.", "Sumar cara a cara suele ser más corto y con menos errores de signo.")],
  [d("pista-reto", "Dame una pista", "El potencial de A suma tres términos, uno por cada cara.", "Las dos primeras caras son fijas. Ajusta la exterior para compensarlas.")],
];
export const B03_DOUBTS: Pages = [
  [d("tierra", "¿La tierra da o quita carga?", "Las dos cosas: da o quita la que haga falta para que V = 0.", "Es un depósito enorme que no cambia de potencial.")],
  [d("hilo", "¿Por qué el hilo vacía la cara interior?", "Con la esfera y la corteza al mismo potencial no puede haber campo entre ellas.", "Sin campo entre ellas, una Gauss en el hueco no encierra carga.")],
  [d("orden", "¿Por dónde empiezo cada estado?", "Por ver qué conductor está aislado y cuál tiene el potencial fijado.", "Cada uno da una ecuación: de carga o de potencial.")],
  [d("pista-reto", "Dame una pista", "La condición es el potencial de la esfera, no su carga.", "Suma sus tres términos con la carga de la esfera como incógnita.")],
];
export const B04_DOUBTS: Pages = [
  [d("lejos", "¿Para qué sirve que estén lejos?", "Así cada esfera reparte su carga por igual y su potencial es kq/R.", "Si estuvieran cerca se influirían y esa fórmula no valdría.")],
  [d("sigma", "¿Y la densidad de carga?", "σ = q/(4πR²), que con q proporcional a R va como 1/R.", "Por eso en las puntas, de radio pequeño, el campo es grande.")],
  [d("campo", "Me dan el campo, no la carga", "Se despeja q = ER²/k en esa esfera.", "La otra sale con la proporción de radios.")],
  [d("pista-reto", "Dame una pista", "Compara q/R en las dos esferas.", "La de radio doble necesita una carga distinta para llegar al mismo valor.")],
];
export const B05_DOUBTS: Pages = [
  [d("cq", "Si doblo V, ¿se dobla C?", "No: se dobla Q y el cociente Q/V sigue igual.", "C es una propiedad del aparato, no de cómo se conecta.")],
  [d("coax", "¿De dónde sale el logaritmo?", "El campo de un hilo va como 1/r, y al integrarlo aparece ln r.", "Solo importa el cociente de radios, así que valen también los diámetros.")],
  [d("serie", "¿Por qué en serie la carga es la misma?", "Las dos armaduras interiores forman un trozo aislado, sin carga total.", "Lo que gana una lo pierde la otra.")],
  [d("orden", "¿Qué calculo primero?", "El equivalente y la carga total.", "Con ellos se vuelve rama por rama.")],
  [d("pista-reto", "Dame una pista", "3C/2 es mayor que C.", "Piensa qué pareja vale menos que C y cómo sumarla a C₁.")],
];
export const B06_DOUBTS: Pages = [
  [d("er", "¿Qué es exactamente ε_r?", "Un número sin unidades, mayor o igual que 1, propio del material.", "Vale 1 para el vacío y casi 1 para el aire.")],
  [d("capas", "¿Por qué en serie y no en paralelo?", "Las capas se atraviesan una detrás de otra y sus tensiones se suman.", "En paralelo irían si cada una tocara las dos armaduras.")],
  [d("chapa", "¿La chapa se carga?", "Sí: sus caras toman −Q y +Q, pero su carga total es cero.", "Por eso dentro el campo se anula.")],
  [d("u", "¿Sirve U = QV/2 con capas?", "Sí, con la carga y la tensión totales.", "Es la suma de las energías de cada capa.")],
  [d("pista-reto", "Dame una pista", "C es inversamente proporcional al hueco de aire que queda.", "Para multiplicarla por un número, divide el hueco entre ese número.")],
];
export const B07_DOUBTS: Pages = [
  [d("e", "¿Por qué baja E sin pila?", "La carga no cambia y el material responde con un campo contrario.", "El campo total queda dividido entre ε_r.")],
  [d("energia", "Con pila la energía sube, ¿de dónde sale?", "De la pila: empuja más carga a las armaduras.", "Sin pila no hay quien aporte y la energía baja.")],
  [d("signos", "¿Y si se unen con signos cambiados?", "Entonces las cargas se restan antes de repartir.", "Lee siempre qué armadura va con cuál; lo habitual es + con +.")],
  [d("orden", "¿Qué miro primero?", "Si la pila sigue conectada después del cambio.", "De eso depende que se conserve V o Q.")],
  [d("pista-reto", "Dame una pista", "Empieza por la magnitud que no puede cambiar.", "Después C, y de C y Q sale todo lo demás.")],
];

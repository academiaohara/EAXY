import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const G01_DOUBTS: Pages = [
  [d("cual", "¿R o F?", "R es seguir vivo más allá de t; F, haber fallado antes.", "Si la pregunta es «aguanta», usa R. Si es «falla antes de», usa F.")],
  [d("hprob", "¿h es una probabilidad?", "No. Es una tasa: fallos por unidad de tiempo entre los que siguen vivos.", "Por eso puede valer más de 1.")],
  [d("indep", "¿Cuándo puedo multiplicar?", "Cuando los sucesos son independientes: que falle uno no cambia la probabilidad del otro.", "Los enunciados de fiabilidad suelen decirlo.")],
  [d("degrada", "¿Cómo sé si se degrada?", "Miro si h crece con el tiempo.", "En la Weibull basta mirar k: mayor que 1, se desgasta.")],
];
export const G02_DOUBTS: Pages = [
  [d("cadena", "¿Los cables están así de verdad?", "No hace falta. El diagrama dice qué se necesita para funcionar, no cómo se cablea.", "Si se necesitan todos, se dibujan en serie.")],
  [d("peor", "¿Por qué baja tanto?", "Cada factor es menor que 1, así que cada componente nuevo reduce el producto.", "La serie nunca es mejor que su peor componente.")],
  [d("sumar", "¿Se suman las vidas?", "No, se suman las tasas λ.", "Las medias no se suman: con dos iguales, la vida media se reduce a la mitad.")],
  [d("formula", "¿Y si son todos iguales?", "El producto es una potencia: R elevado al número de componentes.", "Sirve para hallar cuántos caben.")],
  [d("pista", "Dame una pista", "Añade componentes de uno en uno y mira la fiabilidad.", "Quédate con el último que todavía cumple.")],
];
export const G03_DOUBTS: Pages = [
  [d("kn", "¿Qué es «k de n»?", "Hay n iguales y el sistema necesita al menos k. Serie es n de n; paralelo, 1 de n.", "Se calcula con la binomial.")],
  [d("sumarR", "¿Por qué no sumo las R?", "Porque contarías dos veces los casos en que funcionan varios, y saldría más de 1.", "Se calcula la probabilidad de que fallen todos y se resta a 1.")],
  [d("pasiva", "¿Por qué gana la pasiva?", "La reserva no se gasta mientras espera.", "Se supone que el cambio nunca falla.")],
  [d("minimo", "¿Y para hallar cuántos?", "Despejo n con logaritmos y redondeo hacia arriba.", "Al dividir por un logaritmo negativo se da la vuelta a la desigualdad.")],
  [d("pista", "Dame una pista", "Fíjate en la probabilidad de que fallen todos a la vez.", "Tiene que quedar por debajo de 1 menos lo que piden.")],
];
export const G04_DOUBTS: Pages = [
  [d("y", "¿Cómo leo el enunciado?", "«Se necesitan A y B» es serie. «Basta A o B» es paralelo.", "Empieza por los grupos más pequeños.")],
  [d("orden", "¿Por dónde empiezo a reducir?", "Por el grupo que esté más dentro.", "Cada grupo se cambia por un solo bloque con su fiabilidad.")],
  [d("donde", "¿Dónde conviene duplicar?", "Duplicar cada componente da más fiabilidad que duplicar el sistema entero.", "Hay más caminos posibles.")],
  [d("comp", "¿Cómo compruebo el resultado?", "Un grupo en serie queda por debajo de sus piezas; uno en paralelo, por encima.", "Y nada puede salir de entre 0 y 1.")],
  [d("pista", "Dame una pista", "En una serie manda el eslabón más flojo.", "Mira cuál es antes de pulsar.")],
];
export const G05_DOUBTS: Pages = [
  [d("normal", "¿Y si la vida es normal?", "R(t) es el área a la derecha de t: tipifico y uso el valor de la tabla.", "Si t coincide con la media, sale 0,5.")],
  [d("tiempos", "¿Uso el mismo t para todos?", "Cada componente se evalúa en el tiempo que tiene que aguantar.", "En una rama pueden ser 3 horas y en otra 4.")],
  [d("obra", "¿Aquí el éxito es durar mucho?", "No: en una obra el éxito es terminar antes. El bloque vale F, no R.", "Lee siempre qué suceso representa cada bloque.")],
  [d("redondeo", "¿Cuándo redondeo?", "Solo al final, con 4 decimales.", "Redondear cada R y multiplicar mueve la última cifra.")],
];
export const G06_DOUBTS: Pages = [
  [d("cero", "¿Lo borro del dibujo?", "Puedo: si ha fallado, por ahí no pasa nada.", "En serie desaparece toda su rama.")],
  [d("uno", "¿Y si sé que funciona?", "Lo cambio por un cable: su fiabilidad es 1.", "Si estaba en paralelo, ese grupo entero vale 1.")],
  [d("total", "¿Para qué sirve juntar los dos casos?", "Para sistemas que no son ni serie ni paralelo: se separa por un componente.", "Es la probabilidad total.")],
  [d("cond", "¿Es una probabilidad condicionada?", "Sí: me dan un hecho y calculo sabiendo eso.", "No se multiplica por la probabilidad del hecho.")],
  [d("pista", "Dame una pista", "Hay dos ramas en paralelo.", "Con una sola rama cortada, la salida sigue en verde.")],
];

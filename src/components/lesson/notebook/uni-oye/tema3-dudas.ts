import type { NotebookDoubt } from "../tutor";

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const C01_DOUBTS: Pages = [
  [d("area", "¿Y si me dan el diámetro?", "La sección es un círculo de radio igual a medio diámetro.", "S = π(d/2)². Con el diámetro en milímetros, pásalo antes a metros.")],
  [d("jeje", "¿En qué se diferencian I y J?", "I es la corriente total; J es la corriente por cada metro cuadrado.", "En un hilo más fino, la misma I da una J mayor.")],
  [d("quien", "¿Cómo sé qué se reparte?", "En serie comparten I; en paralelo comparten V.", "Empieza siempre por lo que es igual en los dos hilos.")],
  [d("unid", "¿Qué unidades salen?", "ρ en Ω·m, J en A/m² y E en V/m.", "Si las unidades no cuadran, suele haber un milímetro sin convertir.")],
];

export const C02_DOUBTS: Pages = [
  [d("misma", "¿Cómo sé que están en serie?", "No hay ningún nudo entre ellas: lo que sale de una entra entero en la otra.", "Si sale un cable lateral en medio, ya no están en serie.")],
  [d("menor", "¿Puede el paralelo dar más que una rama?", "No: siempre da menos que la menor.", "Cada rama nueva es otro camino para la corriente.")],
  [d("cual", "¿Qué fórmula de la potencia uso?", "La que use lo que comparten: I²R en serie y V²/R en paralelo.", "Las tres dan lo mismo si V e I son las de esa resistencia.")],
  [d("orden", "¿Por dónde empiezo a reducir?", "Por las resistencias más alejadas de la pila.", "Cada reducción deja un dibujo más sencillo; redibújalo.")],
  [d("pista", "Dame una pista", "El total pedido es menor que R.", "¿Qué tipo de unión baja la resistencia? Decide después cuánto vale la pareja.")],
];

export const C03_DOUBTS: Pages = [
  [d("interna", "¿Qué es la resistencia interna?", "Lo que la propia pila frena a la corriente.", "Se dibuja como una resistencia pequeña en serie con una pila ideal.")],
  [d("signo", "¿Y si I me sale negativa?", "La corriente real va al revés de la flecha que has dibujado.", "El valor absoluto es correcto; no hay que repetir las cuentas.")],
  [d("cuantas", "¿Cuántas ecuaciones escribo?", "Tantas como corrientes desconocidas.", "Con dos nudos y tres ramas: una de nudo y dos de malla.")],
  [d("comun", "¿Y la resistencia de dos mallas?", "Por ella pasa la diferencia o la suma de las dos corrientes.", "Lo dice la ecuación del nudo: respeta las flechas dibujadas.")],
  [d("pista3", "Dame una pista", "Con 3 Ω y 1 A, las pilas deben sumar un total concreto.", "Las que empujan en sentido horario suman y las otras restan.")],
];

export const C04_DOUBTS: Pages = [
  [d("por", "¿Por qué baja en una resistencia?", "La corriente va del punto de más potencial al de menos.", "Si caminas con ella, bajas; si vas en contra, subes.")],
  [d("sinI", "¿Y una resistencia sin corriente?", "No hay salto: sus dos extremos están al mismo potencial.", "IR vale cero porque I vale cero.")],
  [d("orden", "¿V_A − V_B o V_B − V_A?", "Son opuestos.", "Si recorres de B a A y sumas los saltos, obtienes V_A − V_B.")],
  [d("camino", "¿Qué camino elijo?", "El que tenga menos elementos y corrientes conocidas.", "Cualquier otro debe dar lo mismo: sirve para comprobar.")],
  [d("pista4", "Dame una pista", "Mira en cada elemento hacia dónde va la flecha respecto a tu recorrido.", "En la pila no mires la corriente, solo qué borne pisas primero.")],
];

export const C05_DOUBTS: Pages = [
  [d("cortado", "¿Por qué no pasa corriente?", "Cargado del todo, el condensador ya no admite más carga.", "Su rama se comporta como un cable cortado.")],
  [d("pilarama", "¿Y si en su rama hay una pila?", "La pila cuenta en el recorrido aunque no haya corriente.", "Las resistencias de esa rama no aportan salto.")],
  [d("bobina", "¿Y una bobina al cabo de mucho tiempo?", "Es un cable: la corriente ya no cambia.", "Justo al cerrar es al revés: la bobina se comporta como un corte.")],
  [d("lado", "¿Qué armadura es la positiva?", "La que queda conectada al punto de más potencial.", "Sale del signo de la tensión calculada.")],
  [d("pista5", "Dame una pista", "Busca primero las ramas por las que la corriente puede dar la vuelta completa.", "Una rama con un condensador cargado no forma parte de ninguna vuelta.")],
];
export const C06_DOUBTS: Pages = [
  [d("cable", "¿Por qué en t = 0 es un cable?", "Porque sin carga no tiene tensión.", "V = q/C vale 0.")],
  [d("exp", "¿De dónde sale la exponencial?", "De separar variables en la ecuación de la malla.", "La derivada de q es proporcional a lo que falta por cargar.")],
  [d("tau", "¿Qué unidades tiene RC?", "Segundos.", "Ohmio por faradio da segundo.")],
  [d("varias", "¿Y con varias resistencias?", "Se usa la equivalente vista desde el condensador.", "Para ello la pila se sustituye por un cable.")],
  [d("pista", "Dame una pista", "El 63 % se alcanza en un tiempo τ.", "Busca R con RC = 2 s.")],
];

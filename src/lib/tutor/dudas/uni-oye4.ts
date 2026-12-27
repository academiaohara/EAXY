import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_OYE } from "@/components/lesson/notebook/uni-extra/ej-oye";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Ondas y Electromagnetismo";
const r = String.raw;
/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uoye4-${slug}`,
  setId: "oye4-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uoye4-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_OYE4: ExerciseDoubts[] = [
  ejercicio(0, "cinco", [
    ["¿Por dónde empiezo?", [["Ponemos ejes: x a la derecha, y arriba, k saliendo del papel."]], "Un campo entrante es −k."],
    ["¿Por qué i × (−k) da j?", [["Sabemos que k × i = j.", r`\vec i\times(-\vec k) = \vec k\times\vec i = \vec j`]], "Al cambiar el orden y el signo se compensan."],
    ["¿Por qué el 5 no tiene fuerza?", [["Vemos que v y B van en la misma recta.", r`\sin 180^\circ = 0`]], "Sin componente perpendicular no hay fuerza."],
    ["¿Qué hago con B en diagonal?", [["Lo partimos en componente x e y.", r`\vec j\times\vec j = 0; \quad \vec j\times\vec i = -\vec k`]], "La parte paralela a v no aporta."],
    ["¿Por qué se da la vuelta?", [["Multiplicamos v × B por una carga negativa."]], "El signo de q invierte la flecha."],
  ]),
  ejercicio(1, "dos", [
    ["¿De dónde sale R?", [["Igualamos la fuerza magnética a la centrípeta y simplificamos una v.", r`|q| B = \dfrac{m v}{R}`]], "Despejando queda R = mv / |q|B."],
    ["¿No influye la carga?", [["Vemos que las dos cargas valen e en módulo, así que se cancelan."]], "Solo queda el cociente de masas, unas 1836 veces."],
    ["¿Cómo sé que es antihorario?", [["Partimos del punto de entrada yendo a la izquierda y curvamos hacia abajo."]], "Ese recorrido gira contra las agujas del reloj."],
    ["¿Puede girar hacia abajo también?", [["Nos fijamos en el signo: cambia la fuerza."]], "No: con la misma v, cargas opuestas curvan a lados opuestos."],
  ]),
  ejercicio(2, "semi", [
    ["¿Cómo sé que es horario?", [["Entramos hacia la derecha y la fuerza tira hacia abajo."]], "Girar así es moverse como las agujas del reloj."],
    ["¿Por qué d / 2?", [["Vemos que A y C son extremos opuestos del círculo.", r`d = 2R`]], "La distancia entre ellos es el diámetro."],
    ["¿Por qué q sin signo?", [["Usamos módulos: el signo ya lo gastamos en el sentido."]], "B pedido es un módulo, positivo."],
    ["¿De dónde sale el 2?", [["Sustituimos R por d / 2.", r`\dfrac{1}{d/2} = \dfrac{2}{d}`]], "Dividir entre d / 2 multiplica por 2."],
  ]),
  ejercicio(3, "barra", [
    ["¿De dónde sale el 10?", [["Multiplicamos los módulos.", r`20\cdot 0{,}5 = 10`]], "La dirección sale de i × (−k) = j."],
    ["¿Tengo que poner el valor de e?", [["Podemos dejarlo en letras.", r`10\,e \approx 1{,}6\cdot 10^{-18}\;\text{N}`]], "Vale en función de la constante e."],
    ["¿Qué fuerzas se anulan?", [["Sumamos la eléctrica, qE, con la magnética."]], "Si la suma es cero, el electrón no se mueve por la barra."],
    ["¿Por qué E va hacia abajo si F eléctrica sube?", [["Recordamos que sobre una carga negativa la fuerza va contra E."]], "E apunta de la zona positiva, A, a la negativa, B."],
  ]),
  ejercicio(4, "iones", [
    ["¿Importa que sean negativos?", [["Sacamos q factor común y la cancelamos."]], "El campo que hace falta no depende de la carga."],
    ["¿Por qué el signo cambia?", [["Pasamos E al otro lado; E era negativo en y.", r`-(-3\cdot 10^2\,\vec j) = 3\cdot 10^2\,\vec j`]], "v × B debe ir hacia +y."],
    ["¿Por qué B según z?", [["Necesitamos un producto con x que dé y; solo lo da z."]], "Una parte de B según x no produciría fuerza."],
    ["¿Qué significa B negativo?", [["Miramos el signo de la componente."]], "Apunta según −z: hacia dentro del papel."],
  ]),
  ejercicio(5, "placas", [
    ["¿Por qué 0,035?", [["Pasamos los milímetros a metros.", r`35\;\text{mm} = 0{,}035\;\text{m}`]], "Así E sale en V/m."],
    ["¿Cómo sé que B entra?", [["Probamos B entrante.", r`\vec i\times(-\vec k) = \vec j`]], "Da fuerza hacia arriba, la que necesitamos."],
    ["¿No hace falta la carga del protón?", [["Dividimos los dos lados entre e."]], "No: se cancela."],
    ["¿Y el peso del protón?", [["Lo despreciamos: es muchísimo menor que estas fuerzas."]], "Solo cuentan E y B."],
  ]),
  ejercicio(6, "imanes", [
    ["¿Hacia dónde va B fuera del imán?", [["Vamos del polo N al polo S."]], "Frente al alambre hay un N a la izquierda y un S a la derecha."],
    ["¿Por qué L es −k?", [["Damos a L el sentido de la corriente."]], "Entra en el papel, o sea −k."],
    ["¿Cómo sale −j?", [["Sacamos el signo fuera.", r`(-\vec k)\times\vec i = -\vec j`]], "La fuerza va hacia abajo."],
  ]),
  ejercicio(7, "cubo", [
    ["¿No hay que sumar cuatro tramos?", [["Podemos hacerlo, y los vectores intermedios se cancelan.", r`\overrightarrow{AC}+\overrightarrow{CD}+\overrightarrow{DE}+\overrightarrow{EF} = \overrightarrow{AF}`]], "Sale lo mismo con un solo producto."],
    ["¿Por qué final menos inicial?", [["Orientamos el vector como la corriente, de A a F."]], "Al revés saldría la fuerza con el signo cambiado."],
    ["¿Dónde está el 1 del campo?", [["Escribimos B = 1 j en teslas."]], "Multiplicar por 1 no cambia el número."],
    ["¿Qué pasa con la parte en j?", [["Vemos que es paralela a B.", r`\vec j\times\vec j = 0`]], "No produce fuerza."],
  ]),
  ejercicio(8, "tres", [
    ["¿Por qué es cero sin calcular?", [["Sumamos todos los trocitos de cable y volvemos al punto de partida."]], "El vector total recorrido es nulo."],
    ["¿Por qué 3/4?", [["Tomamos el área de 270° de un círculo de 360°.", r`\dfrac{270}{360} = \dfrac{3}{4}`]], "Falta el cuarto entre A y C."],
    ["¿Por qué las dos componentes negativas?", [["Nos dicen que B se inclina hacia −y y hacia −z."]], "El 30° se mide desde −z: el coseno va con k."],
    ["¿Qué pasa con la parte en k?", [["Vemos que es paralela a m.", r`\vec k\times\vec k = 0`]], "No hace momento."],
  ]),
  ejercicio(9, "cuarto", [
    ["¿Puedo cambiar el arco por una recta?", [["Sí, porque unimos los mismos extremos en un campo uniforme."]], "La fuerza solo depende del principio y del final."],
    ["¿Qué pasa con la parte en x?", [["Vemos que es paralela a B.", r`\vec i\times\vec i = 0`]], "Solo queda la parte en y, con j × i = −k."],
    ["¿De dónde sale 0,01 π?", [["Elevamos el radio y dividimos entre cuatro.", r`\dfrac{\pi\cdot 0{,}2^2}{4} = 0{,}01\,\pi`]], "Con I = 1 A queda ese momento magnético."],
    ["¿Por qué usar toda la espira aquí?", [["Calculamos el momento del circuito completo, no solo del arco."]], "El área es la encerrada por los tres tramos."],
  ]),
  ejercicio(10, "completo", [
    ["¿Por qué desaparece Bx?", [["Vemos que AO va según x, paralelo a Bx.", r`\vec i\times\vec i = 0`]], "Esa parte no empuja el tramo."],
    ["¿Por qué no está By?", [["Vemos que OB va según y."]], "La componente paralela no produce fuerza."],
    ["¿Cómo trato el arco sin integrar?", [["Restamos coordenadas.", r`A - B = -R\,\vec i - R\,\vec j`]], "En campo uniforme basta ese vector."],
    ["¿Para qué sumar si ya lo sé?", [["Comprobamos así que los tres tramos están bien."]], "Si no da cero, hay un signo mal."],
    ["¿Por qué m entra?", [["Ponemos los dedos según la corriente horaria; el pulgar entra."]], "Por eso lleva signo menos."],
    ["¿Cómo sale el paréntesis?", [["Hacemos los dos productos.", r`-\vec k\times B_x\vec i = -B_x\vec j; \quad -\vec k\times B_y\vec j = B_y\vec i`]], "Sumamos las dos partes."],
    ["¿Y si tomo la otra normal?", [["Cambiamos el signo del flujo."]], "El signo depende de la normal elegida: aquí es +z."],
  ]),
  ejercicio(11, "bobina", [
    ["¿Por qué multiplico por 100?", [["Sumamos el momento de cada vuelta."]], "Cien vueltas, cien veces el momento de una."],
    ["¿El 30° es del eje o del plano?", [["Nos dan el ángulo de m, que va por el eje de la bobina."]], "Es el ángulo entre m y B."],
    ["¿Por qué sale −k?", [["Usamos j × i = −k."]], "El momento entra en el papel: giro horario."],
    ["¿Puedo dejarlo con π?", [["Lo escribimos sin operar.", r`M = 2{,}56\,\pi\cdot 0{,}4 = 1{,}024\,\pi\;\text{N·m}`]], "Es la misma respuesta."],
  ]),
  ...dudasExtra(EJ_OYE, "oye4-ejercicios", 12, "Ingeniería; Ondas y Electromagnetismo"),
];

import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Ondas y Electromagnetismo";
const r = String.raw;

/** [pregunta, [frase, cuenta?][], conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uoye5-${slug}`, setId: "oye5-ejercicios", index, course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) }));
    const doubt: Doubt = { id: `uoye5-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_OYE5: ExerciseDoubts[] = [
  ejercicio(0, "dos-hilos", [
    ["¿Por qué va hacia la izquierda?", [["Vamos del hilo a O: hacia abajo.", r`\hat u = -\hat j`], ["La corriente entra, así que cambiamos el signo de k × u.", r`-\hat k \times (-\hat j) = -\hat i`]], "El campo del hilo 1 en O apunta hacia −x."],
    ["¿De dónde salen 0,8 y 0,6?", [["Vamos del hilo 2 a O.", r`\hat u = (-0{,}6;\ -0{,}8)`], ["Giramos ese vector y cambiamos el signo porque la corriente entra.", r`-\hat k \times \hat u = (-0{,}8;\ 0{,}6)`]], "Son los catetos del triángulo 3, 4, 5 cambiados de sitio."],
    ["¿No puedo sumar los módulos?", [["Tenemos dos flechas que no apuntan igual.", r`B_1 = \dfrac{5\mu_0}{\pi} \; ; \quad B_2 = \dfrac{5\mu_0}{\pi}`]], "No: sumamos las componentes x por un lado y las y por otro."],
  ]),
  ejercicio(1, "cuadrado", [
    ["¿Por qué la distancia es a entre raíz de 2?", [["La diagonal del cuadrado la sacamos con Pitágoras y tomamos la mitad.", r`d = \dfrac{\sqrt{a^2+a^2}}{2} = \dfrac{a}{\sqrt 2}`]], "Los cuatro vértices están a esa distancia del centro."],
    ["¿Cómo sé la dirección de cada campo?", [["Trazamos la diagonal hasta O: B es perpendicular a ella."], ["Con la corriente saliente giramos en sentido antihorario."]], "Para A y B salen dos flechas hacia arriba."],
    ["¿Por qué C repite la dirección de A?", [["Situamos C en el lado opuesto, y eso invierte el campo."], ["Además su corriente entra, y eso nos lo vuelve a invertir."]], "Dos cambios de signo dejan la misma dirección."],
    ["¿Dónde han ido las componentes x?", [["Sumamos las cuatro componentes horizontales.", r`1 - 1 + 1 - 1 = 0`], ["Las verticales las sumamos: apuntan todas igual.", r`1 + 1 + 1 + 1 = 4`]], "Solo queda componente vertical."],
  ]),
  ejercicio(2, "tres-d", [
    ["¿Por qué no uso la coordenada y en el hilo 1?", [["El hilo es paralelo al eje y, así que siempre tenemos un punto suyo a la altura de O."], ["Solo medimos en el plano perpendicular.", r`d = \sqrt{4^2 + 3^2} = 5`]], "La distancia a un hilo es la perpendicular."],
    ["¿Qué cambia porque la corriente vaya hacia −z?", [["En el producto vectorial ponemos el signo menos.", r`-\hat k \times \dfrac{-\hat i - 2\hat j}{\sqrt 5} = \dfrac{-2\hat i + \hat j}{\sqrt 5}`]], "Se invierte el sentido de giro del campo."],
    ["¿Se pueden sumar campos de planos distintos?", [["Los dos son vectores en el mismo punto, así que los sumamos por componentes."]], "Sí: la componente x es −1,2 − 1,6; las otras salen de un solo hilo."],
    ["¿Por qué la parte x de B no cuenta?", [["La velocidad va según x y sabemos que un vector por su paralelo da cero.", r`\hat i \times \hat i = 0`]], "Solo desvían las componentes perpendiculares a v."],
    ["¿Qué hace el signo del electrón?", [["Multiplicamos por una carga negativa.", r`q = -1{,}6\cdot 10^{-19}\ \text{C}`]], "La fuerza va al revés que v × B."],
  ]),
  ejercicio(3, "sector", [
    ["¿Por qué los radios no crean campo en O?", [["En ellos vemos que el hilo apunta hacia O.", r`d\vec l \times \hat r = 0`]], "El producto vectorial de paralelos es cero."],
    ["¿De dónde sale el 16?", [["Simplificamos π y R.", r`\dfrac{\pi/4}{4\pi R} = \dfrac{1}{16 R}`]], "Es un octavo de vuelta: la octava parte de una espira."],
    ["¿Cómo sé que sale?", [["Cerramos los dedos de la mano derecha en sentido antihorario y vemos el pulgar hacia fuera."]], "Antihorario visto de frente: campo saliente."],
  ]),
  ejercicio(4, "semicirculos", [
    ["¿Por qué hay un 4 en el denominador?", [["Tenemos media espira.", r`\dfrac{1}{2}\cdot\dfrac{\mu_0 I}{2R} = \dfrac{\mu_0 I}{4R}`]], "Una semicircunferencia da la mitad que la espira."],
    ["Si la corriente es la misma, ¿por qué cambia el sentido?", [["Desde O vemos que un arco gira en un sentido y el otro en el contrario."]], "Lo que cuenta es el giro alrededor de O."],
    ["¿Por qué no se suman?", [["Un campo sale y otro entra, así que los restamos.", r`B = B_1 - B_2`]], "Son vectores opuestos sobre el mismo eje."],
    ["¿Cómo sé hacia dónde queda el total?", [["Comparamos los dos radios.", r`R_1 < R_2 \Rightarrow B_1 > B_2`]], "Gana el arco pequeño: el campo sale."],
  ]),
  ejercicio(5, "cuatro-arcos", [
    ["¿Por qué el ángulo es π/2?", [["El arco grande va de 45° a 135°: nos queda un ángulo recto."]], "Un cuarto de vuelta son π/2 radianes."],
    ["¿Cuánto mide el otro ángulo?", [["Restamos a la vuelta completa el cuarto de arriba.", r`2\pi - \dfrac{\pi}{2} = \dfrac{3\pi}{2}`]], "Son tres cuartos de circunferencia."],
    ["¿Por qué 6 sobre 16?", [["Ponemos el mismo denominador.", r`\dfrac{3}{8} = \dfrac{6}{16}`]], "Así los sumamos directamente."],
  ]),
  ejercicio(6, "coaxial", [
    ["¿La corriente de fuera no influye?", [["Trazamos la curva y vemos que el cilindro hueco queda fuera de ella."]], "No entra en la corriente encerrada."],
    ["¿Por qué va con r al cuadrado?", [["La corriente se reparte por la sección, y comparamos áreas.", r`\dfrac{\pi r^2}{\pi R^2}`]], "Encerramos la misma fracción de corriente que de área."],
    ["¿De dónde sale el 5?", [["Calculamos el área total del hueco.", r`\pi(9R^2 - 4R^2) = 5\pi R^2`]], "Es el denominador de la fracción encerrada."],
    ["¿No se me olvida la corriente del centro?", [["La hemos metido al restar.", r`I - I\,\dfrac{r^2-4R^2}{5R^2} = I\,\dfrac{9R^2 - r^2}{5R^2}`]], "Ya está incluida: es el primer término."],
    ["¿Cómo compruebo el resultado del hueco?", [["Sustituimos los bordes: en 3R da cero y en 2R coincide con la región anterior."]], "Si las fronteras casan, la expresión está bien."],
  ]),
  ejercicio(7, "hilo-tubo", [
    ["¿Puedo tratar el tubo como un hilo?", [["Fuera de él encerramos toda su corriente y hay simetría circular.", r`B = \dfrac{\mu_0 I}{2\pi r}`]], "Sí, midiendo la distancia desde su eje."],
    ["¿Por qué (−5, 6)?", [["Vamos del origen a P y giramos el vector un cuarto de vuelta antihorario.", r`(6;\ 5) \rightarrow (-5;\ 6)`]], "La corriente sale, así que giramos en sentido antihorario."],
    ["¿Dónde ha ido la raíz de 61?", [["Multiplicamos las dos raíces.", r`\sqrt{61}\cdot\sqrt{61} = 61`]], "Queda 61 en el denominador."],
    ["¿De dónde sale el 344?", [["Ponemos 40 con denominador 61.", r`40 = \dfrac{2440}{61}`], ["Sumamos y sacamos factor 10.", r`\dfrac{2440 + 1000}{61} = 10\cdot\dfrac{344}{61}`]], "Es la suma de las dos componentes x dividida entre 10."],
  ]),
  ejercicio(8, "solenoide", [
    ["¿Puedo usar la fórmula del solenoide largo?", [["Comparamos el largo con el radio.", r`120\ \text{cm} \gg 2{,}5\ \text{cm}`]], "Sí: es muy largo frente a su radio."],
    ["¿Por qué sale un número redondeado?", [["Tenemos π en el denominador y las espiras deben ser un número entero."]], "Damos 3630 espiras, con «aproximadamente»."],
    ["¿Por qué la longitud sale exacta?", [["Al multiplicar por 2πr simplificamos π.", r`\dfrac{2\pi}{4\pi\cdot 10^{-7}} = \dfrac{1}{2\cdot10^{-7}}`]], "No hace falta redondear antes."],
  ]),
  ejercicio(9, "toroide", [
    ["¿Por qué N y no n?", [["En la curva contamos todas las espiras, una por vuelta.", r`I_{enc} = N I`]], "La curva atraviesa las N espiras."],
    ["¿Por qué fuera se anulan?", [["Vemos que cada espira cruza el plano dos veces, con sentidos opuestos."]], "Entra lo mismo que sale."],
    ["¿Por qué hay que integrar?", [["B cambia con r, así que sumamos franjas de área c por dr.", r`dS = c\,dr`]], "Con B no uniforme no vale B por S."],
    ["¿Por qué sale N al cuadrado?", [["Una N la sacamos de B y otra de contar las espiras atravesadas.", r`L = \dfrac{N\Phi}{I}`]], "El campo y el flujo total crecen los dos con N."],
  ]),
  ejercicio(10, "triangulo", [
    ["¿Atraen o repelen?", [["Comparamos los sentidos: uno sale y el otro entra."]], "Corrientes contrarias: se repelen."],
    ["¿Por qué coseno de 30?", [["Vemos que cada fuerza forma 30° con la vertical.", r`\cos 30^\circ = \dfrac{\sqrt 3}{2}`]], "Solo sobreviven las partes verticales, y tenemos dos."],
    ["¿Cómo sé que B va hacia +x?", [["Probamos con la fuerza.", r`\hat k \times \hat i = \hat j`]], "Con B hacia +x la fuerza sale hacia arriba, como debe."],
  ]),
  ejercicio(11, "espira-cable", [
    ["¿De dónde sale el 2R del denominador?", [["Usamos el campo en el centro de una espira completa.", r`B = \dfrac{\mu_0 I}{2R}`]], "No lleva π: no es un hilo recto."],
    ["¿Por qué el cable también da campo saliente?", [["Apuntamos el pulgar hacia +y y vemos que, a la izquierda del cable, los dedos salen del papel."]], "Por eso los dos campos se suman."],
    ["¿Por qué basta el campo en O?", [["La espira pequeña es tan chica que tomamos B uniforme en ella.", r`r \ll R`]], "Toda ella siente el campo del centro."],
    ["¿Por qué hacia −y?", [["Hacemos el producto de los unitarios.", r`\hat i \times \hat k = -\hat j`]], "El momento intenta girar m hacia B."],
    ["¿Por qué I1 no desaparece aquí?", [["Lo escribimos en el flujo aunque sea constante."], ["Al derivar nos desaparece porque no cambia."]], "Está en el flujo, pero no en la fem."],
    ["¿Cómo sé que es antihoraria?", [["Vemos que el flujo saliente baja y la corriente inducida quiere reponerlo."], ["Para crear campo saliente la hacemos girar en sentido antihorario."]], "Lenz: se opone al cambio."],
  ]),
];

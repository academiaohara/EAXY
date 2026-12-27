import { dudasExtra } from "@/components/lesson/notebook/uni-extra/ejercicios";
import { EJ_QUI } from "@/components/lesson/notebook/uni-extra/ej-qui";
/** Química; Tema 9: dudas de los ejercicios, una por paso. */
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

const COURSE = "Ingeniería; Química";

/** [pregunta, frases, conclusión] */
type D = [string, string[], string];
const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uqca9-${slug}`,
  setId: "qca9-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const steps = pasos.map((say): DoubtStep => ({ say }));
    const doubt: Doubt = { id: `uqca9-${slug}-${k + 1}`, question, steps, result: { say: result } };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_QUI9: ExerciseDoubts[] = [
  ejercicio(0, "cuales", [
    ["¿Por qué un elemento solo vale 0?", ["En S o H_2 repartimos los electrones entre átomos iguales."], "Nadie se los lleva: número cero."],
    ["¿Cómo sé que el cinc pasa a +2?", ["En ZnCl_2 tenemos dos cloros de −1.", "Para sumar cero ponemos +2 al cinc."], "Se despeja con la suma."],
    ["¿Y el cloro no cambia?", ["Comparamos a los dos lados: vale −1 antes y después."], "Es un espectador."],
    ["¿No es una reacción importante igualmente?", ["Sí, pero solo nos fijamos en si hay traspaso de electrones."], "Es de ácido y base."],
  ]),
  ejercicio(1, "mn-hcl", [
    ["¿De dónde sale el +7?", ["Contamos cuatro oxígenos a −2, que suman −8.", "Para que el ion sume −1 ponemos +7."], "El manganeso vale +7."],
    ["¿Por qué van dos cloros?", ["Sale una molécula con dos átomos, así que partimos de dos iones."], "Primero se ajustan los átomos."],
    ["¿Por qué 2 y 5 y no 5 y 2?", ["Buscamos que 5 electrones por 2 igualen a 2 electrones por 5."], "Cada una se multiplica por los electrones de la otra."],
    ["¿Por qué 16 HCl si solo se oxidan 10?", ["Los otros 6 cloros los usamos para MnCl_2 y KCl."], "No todo el HCl se oxida."],
  ]),
  ejercicio(2, "mn-ki", [
    ["¿Por qué 8 protones?", ["Ponemos 4 aguas por los 4 oxígenos; llevan 8 hidrógenos."], "Los añadimos como H⁺ al otro lado."],
    ["¿Por qué el yodo se oxida?", ["Vemos que pasa de −1 a 0: su número sube."], "Subir es oxidarse."],
    ["¿Cómo compruebo que está bien?", ["Sumamos cargas: a la izquierda −2 + 16 − 10 = +4.", "A la derecha tenemos 2 por +2."], "La carga coincide."],
    ["¿El oxidante no es el que se oxida?", ["Lo llamamos así porque oxida al otro, y para eso gana electrones."], "Oxidante: el que se reduce."],
    ["¿Cómo salen 16 de HCl?", ["Necesitamos 16 protones y cada HCl da uno."], "Los cloros sobrantes van con el potasio."],
  ]),
  ejercicio(3, "cu", [
    ["¿Por qué el cobre no reduce a H⁺?", ["Comparamos potenciales: el del cobre está por encima del del hidrógeno."], "Aquí quien oxida es el sulfato."],
    ["¿De dónde sale el +6?", ["Contamos cuatro oxígenos a −2 y un ion de carga −2."], "El azufre vale +6."],
    ["¿No hay que multiplicar?", ["Tenemos 2 electrones en cada semirreacción."], "Se suman directamente."],
    ["¿Por qué 2 de ácido?", ["Usamos un sulfato para dar SO_2 y otro para formar CuSO_4."], "Salen dos ácidos."],
  ]),
  ejercicio(4, "daniell", [
    ["¿Por qué escribo una reacción que no ocurre?", ["La planteamos para calcular su potencial y ver el signo."], "El signo decide."],
    ["¿Qué significa un potencial negativo?", ["Nos dice que la reacción espontánea es la contraria."], "El cobre no se disuelve."],
    ["¿Qué le pasa a la lámina de cinc?", ["Vemos que se disuelve y se recubre de cobre."], "Hay reacción directa."],
    ["¿Y el signo de la energía?", ["Usamos la relación con signo menos: a E positivo le toca energía negativa."], "Espontánea."],
    ["Si reacciona, ¿por qué no da corriente?", ["Sin hilo entre los dos, los electrones no recorren ningún circuito que podamos usar."], "La energía se va en calor."],
  ]),
  ejercicio(5, "clo-pila", [
    ["¿Cómo sé quién es el ánodo?", ["Comparamos −0,14 con +1,19: se oxida el menor."], "El estaño."],
    ["¿Qué hace el electrodo inerte?", ["Lo usamos solo para recoger y entregar electrones."], "No aparece en la reacción."],
    ["¿Por qué no multiplico?", ["Tenemos dos electrones a cada lado."], "Se cancelan directamente."],
    ["¿Por qué van comas en la derecha?", ["Separamos con coma lo que está en la misma disolución."], "La barra es para cambio de fase."],
  ]),
  ejercicio(6, "ni-co", [
    ["Los dos son negativos, ¿cuál es menor?", ["Situamos −0,28 más abajo que −0,23 en la escala."], "El cobalto."],
    ["¿Por qué el oxidante es el ion?", ["Vemos que es Ni²⁺ quien gana electrones."], "El metal Co los cede."],
    ["¿Por qué sale tan poco voltaje?", ["Restamos dos potenciales muy parecidos."], "Por eso las concentraciones pueden invertirla."],
    ["¿En qué unidades sale?", ["Multiplicamos culombios por voltios."], "Julios: son 9,65 kJ."],
    ["¿Puedo escribirlo al revés?", ["Ponemos siempre el ánodo a la izquierda, por convenio."], "Al revés diría otra pila."],
  ]),
  ejercicio(7, "pb-na", [
    ["¿Por qué dos sodios?", ["El plomo toma 2 electrones y cada sodio nos da 1."], "Hacen falta dos."],
    ["¿No debería contar dos veces el sodio?", ["Medimos el potencial por electrón: no depende de la cantidad."], "Se resta una vez."],
    ["¿Qué error se ha cometido?", ["Si duplicamos el potencial del sodio, obtenemos la cifra falsa."], "Es el error típico."],
  ]),
  ejercicio(8, "i-al", [
    ["¿Puede el I⁻ reducirse?", ["Vemos que ya tiene el electrón de más: solo puede cederlo."], "El que puede reducirse es el yodo."],
    ["¿Cuántos electrones son?", ["Buscamos el mínimo común múltiplo de 3 y 2."], "Seis."],
    ["¿Entonces la premisa es falsa?", ["La desigualdad la damos por buena; falla la conclusión."], "Implica que el yodo oxida al aluminio."],
  ]),
  ejercicio(9, "dicromato", [
    ["¿Por qué 6 electrones?", ["Hay dos cromos y cada uno nos baja 3."], "Seis en total."],
    ["¿Por qué multiplico por 3?", ["Necesitamos gastar los 6 y cada Cl_2 libera 2."], "Tres moléculas."],
    ["¿Por qué resto 1,36?", ["Proponemos que el cloruro se oxide, así que hace de ánodo."], "Cátodo menos ánodo."],
    ["¿Menos por menos?", ["Juntamos el signo de la fórmula con el del potencial."], "La energía sale positiva."],
    ["¿K puede ser menor que 1?", ["Sí: nos indica que en el equilibrio dominan los reactivos."], "Casi no se forma producto."],
  ]),
  ejercicio(10, "mn-i-pila", [
    ["¿Uso coeficientes en los potenciales?", ["No: restamos los valores de la tabla tal cual."], "E° es intensivo."],
    ["¿De dónde sale n = 10?", ["Miramos los electrones que cancelamos al sumar."], "Diez."],
    ["¿Una K tan grande tiene sentido?", ["Con casi un voltio y diez electrones esperamos un número gigantesco."], "A efectos prácticos, reacción completa."],
    ["¿Qué hay que demostrar?", ["Comprobamos que la energía libre es negativa."], "Entonces puede dar trabajo eléctrico."],
    ["¿Dónde pongo el I_2?", ["Lo dejamos junto a los yoduros, en el ánodo."], "Con su platino."],
  ]),
  ejercicio(11, "k-nico", [
    ["¿De dónde sale la fórmula?", ["Igualamos −nFE° con −RT ln K."], "Se despeja ln K."],
    ["¿En kelvin?", ["Sí: usamos 298 K, que son 25 °C."], "Siempre temperatura absoluta."],
    ["¿Es logaritmo decimal?", ["No: deshacemos un neperiano con la exponencial."], "Base e."],
  ]),
  ejercicio(12, "mn-nernst", [
    ["¿Por qué no está el I_2 en Q?", ["Es un sólido y no lo contamos."], "Los sólidos no entran."],
    ["¿Cómo sale un Q tan grande?", ["Dividimos entre 0,2 elevado a 10, que es muy pequeño."], "Unos diez millones."],
    ["¿Por qué baja tan poco?", ["Dividimos 0,0592 entre 10 electrones."], "La corrección es pequeña."],
  ]),
  ejercicio(13, "nico-nernst", [
    ["¿Por qué aquí sumo el logaritmo?", ["En la reducción el ion está en el denominador de Q; al invertirlo cambiamos el signo."], "Menos iones, menor potencial."],
    ["¿El sólido no aparece?", ["Solo ponemos la concentración del ion."], "El metal no cuenta."],
    ["¿Por qué resto al revés que antes?", ["Tomamos como cátodo el potencial mayor, que ahora es el del cobalto."], "Así sale positivo."],
    ["¿Puede una pila cambiar de sentido?", ["Sí, cuando partimos de potenciales estándar muy parecidos."], "Decide el potencial real."],
  ]),
  ejercicio(14, "clo-nernst", [
    ["¿Este E° cambia con la concentración?", ["No: calculamos primero el estándar y luego corregimos."], "E° es fijo."],
    ["¿Por qué el protón va al cuadrado?", ["Tenemos coeficiente 2 en la reacción."], "Cada uno elevado a su coeficiente."],
    ["¿Por qué sube E?", ["Hay pocos productos: restamos un número negativo."], "La pila empuja más."],
    ["¿Por qué K tiene E° y no 1,37?", ["La constante la definimos a partir del potencial estándar."], "En equilibrio E vale cero."],
    ["¿Cómo aparece el pH?", ["Usamos que el logaritmo del protón es el pH cambiado de signo."], "Sale por 2 y se simplifica con el 2 de n."],
    ["¿Es razonable un pH de 2,2?", ["Al quitar protones bajamos E de 1,33 a 1,2."], "Sí: menos ácido, menos voltaje."],
  ]),
  ejercicio(15, "cromo", [
    ["¿Puedo dar la vuelta a la reacción?", ["Sí: invertimos la que no era espontánea."], "Su potencial cambia de signo."],
    ["¿El cloro es un gas, qué electrodo lleva?", ["Lo burbujeamos sobre platino."], "Electrodo inerte."],
    ["¿Y el agua?", ["La escribimos en la ecuación, pero no en Q."], "Es el disolvente."],
    ["¿Por qué sale una potencia tan pequeña?", ["Sumamos exponentes: 1 + 6 + 14 − 2 = 19."], "Q vale 10 elevado a −19."],
    ["¿Por qué sube tanto E?", ["Restamos un término muy negativo, con 19 en el logaritmo."], "La pila queda bastante lejos del estándar."],
  ]),
  ejercicio(16, "salmuera", [
    ["¿Por qué el ánodo oxida?", ["Llamamos ánodo al electrodo donde hay oxidación, sea pila o cuba."], "Un catión de sodio no puede oxidarse."],
    ["¿De dónde sale el OH⁻?", ["Al quitar hidrógeno al agua nos queda hidróxido."], "La disolución se vuelve básica."],
    ["¿Y el sodio?", ["Lo dejamos como espectador en disolución."], "Forma NaOH."],
    ["¿Qué indica el signo negativo?", ["Vemos que no es espontánea: hay que aportar tensión."], "Al menos 2,19 V."],
  ]),
  ejercicio(17, "hierro", [
    ["¿Qué significa estar por debajo?", ["Comparamos potenciales de reducción: el menor cede electrones antes."], "El magnesio."],
    ["¿Se acaba el bloque?", ["Sí, y por eso lo cambiamos cada cierto tiempo."], "De ahí lo de sacrificio."],
    ["¿Por qué comparo con el oxígeno?", ["Es quien corroe al aire; lo comparamos con 1,23 V en medio ácido."], "No alcanza para el oro."],
  ]),
  ...dudasExtra(EJ_QUI, "qca9-ejercicios", 18, "Ingeniería; Química"),
];

"use client";

import { EsquemaFigure } from "../../uni-inf/E01VonNeumann";
import { renglones } from "../../uni-inf/tema5";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Fundamentos de Informática; Tema 5 El ordenador: hardware y redes: ejercicios agrupados por tipo de
 * pregunta de examen. Los que llevan `source` son de exámenes reales, sin decir de dónde. Dudas en
 * `src/lib/tutor/dudas/uni-inf5.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const VF = "Verdadero o falso";
const CORTAS = "Preguntas cortas";
const CPU = "Procesador y buses, paso a paso";
const MEMORIA = "Capacidad de la memoria";
const TIEMPOS = "Reloj y velocidades";
const REDES = "Redes y direcciones IP";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Verdadero o falso ───────────────────────────────────────────────────
  {
    title: "Cinco afirmaciones sobre Von Neumann",
    level: "basico",
    lesson: 1,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) en la arquitectura de Von Neumann, tanto los programas como los datos se almacenan en memoria principal; b) únicamente los programas se almacenan en memoria principal, y los datos siempre en ficheros; c) ejemplos de periféricos son ratones, impresoras y monitores; d) el intercambio de información entre el bus de datos y la memoria se realiza a través del registro de dirección; e) los ordenadores Apple ya no responden a la arquitectura de Von Neumann, y los de Windows, sí.",
    steps: [
      s(renglones("memoria principal: programas y datos"), "a) Verdadera: es la idea central del esquema."),
      s(renglones("b) contradice la a)"), "b) Falsa: los datos con los que se trabaja también están en la memoria principal."),
      s(renglones("ratón: entrada", "impresora y monitor: salida"), "c) Verdadera: los tres comunican el ordenador con el exterior."),
      s(renglones("dirección: dónde", "dato: qué"), "d) Falsa: por el registro de dirección pasa la posición, no el contenido."),
      s(renglones("CPU + memoria + E/S + buses"), "e) Falsa: los dos tienen esas partes. La marca y el sistema operativo no cambian el esquema."),
    ],
    answer: "a) V; b) F; c) V; d) F; e) F",
  },
  {
    title: "Memoria, buses y red en cuatro frases",
    level: "basico",
    lesson: 4,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso (el acierto suma 0,25 y el fallo resta 0,125): a) el intercambio de datos entre la memoria y la CPU se realiza a través del bus de direcciones; b) al apagar el ordenador, la información almacenada en la memoria RAM o principal se borra; c) para conectar equipos distantes se utilizan routers; d) la dirección IP 156.35.14.0 es correcta.",
    steps: [
      s(renglones("datos: bus de datos", "posición: bus de direcciones"), "a) Falsa: cada bus lleva lo que dice su nombre."),
      s(renglones("RAM: volátil"), "b) Verdadera: sin corriente pierde su contenido."),
      s(renglones("cercanos: switch", "distantes: router"), "c) Verdadera: el router une redes distintas."),
      s(renglones("156; 35; 14; 0: todos de 0 a 255"), "d) Verdadera: son cuatro números y ninguno pasa de 255. El 0 está permitido."),
    ],
    answer: "a) F; b) V; c) V; d) V",
  },
  {
    title: "Hardware, BIOS, switch y discos",
    level: "basico",
    lesson: 5,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) el hardware es el conjunto de elementos físicos que componen un ordenador, y es inútil aisladamente: necesita un software, como el sistema operativo; b) la CPU y la memoria principal se comunican mediante una colección de cables llamados buses, y la BIOS es la encargada de transmitir la información entre las dos; c) la diferencia principal entre un switch y un router es el alcance: el switch comunica equipos cercanos y el router, distantes; d) los discos duros se basan en el magnetismo, y los de estado sólido, en chips de memoria flash.",
    steps: [
      s(renglones("hardware + software = sistema"), "a) Verdadera: cada uno necesita al otro."),
      s(renglones("BIOS: programa de arranque"), "b) Falsa por la segunda mitad: la información la llevan los buses. La BIOS arranca el ordenador."),
      s(renglones("switch: misma red", "router: entre redes"), "c) Verdadera."),
      s(renglones("HDD: magnetismo", "SSD: flash"), "d) Verdadera: por eso el SSD no tiene piezas que se muevan."),
    ],
    answer: "a) V; b) F; c) V; d) V",
  },
  {
    title: "Placa base, palabra de memoria y UAL",
    level: "medio",
    lesson: 3,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) ejemplos de periféricos son la placa base, la memoria y el ventilador; b) una posición o palabra de memoria se caracteriza por su longitud en bits, y se accede a ella mediante una dirección; c) actualmente los ordenadores con varias CPU no necesitan ni tienen UAL.",
    steps: [
      s(renglones("placa; memoria; ventilador: partes internas"), "a) Falsa: ninguno comunica el ordenador con el exterior."),
      s(renglones("palabra: 8, 16, 32 o 64 bits", "dirección: su número"), "b) Verdadera: son las dos cosas que definen una posición."),
      s(renglones("UAL = ALU", "varias CPU: varias ALU"), "c) Falsa: UAL es el nombre en español de la ALU, y cada CPU lleva la suya."),
    ],
    answer: "a) F; b) V; c) F",
  },
  // ── Preguntas cortas ────────────────────────────────────────────────────
  {
    title: "Dibuja la arquitectura de un ordenador",
    level: "basico",
    lesson: 1,
    kind: CORTAS,
    source: EXAMEN,
    statement: "Dibuja un esquema con la arquitectura típica de un ordenador, la de Von Neumann, e identifica los componentes hardware relevantes.",
    steps: [
      s(renglones("CPU: control; ALU; registros"), "Empezamos por la CPU, con sus tres partes dentro."),
      s(renglones("memoria principal: programas y datos"), "Añadimos la memoria principal y escribimos qué guarda."),
      s(renglones("unidad de E/S", "periféricos"), "Ponemos la unidad de entrada/salida y, unidos a ella, los periféricos."),
      { tex: renglones("buses: datos; direcciones; control"), say: "Unimos todo con los buses. Así queda el dibujo.", fig: { from: 0 } },
    ],
    answer: "CPU, memoria principal, unidad de E/S, periféricos y buses",
  },
  {
    title: "Los tipos de buses y su función",
    level: "basico",
    lesson: 4,
    kind: CORTAS,
    source: EXAMEN,
    statement: "Indica los tipos de buses que hay en un sistema informático y la función de cada uno.",
    steps: [
      s(renglones("bus: líneas que llevan bits"), "Definimos bus: el conjunto de cables o pistas que une las partes del ordenador."),
      s(renglones("bus de datos: qué"), "Transmite la información entre la CPU y la memoria o los periféricos."),
      s(renglones("bus de direcciones: dónde"), "Indica la posición o el dispositivo al que va destinada esa información."),
      s(renglones("bus de control: qué hacer"), "Lleva las órdenes de la unidad de control, como leer o escribir."),
    ],
    answer: "Datos: la información; direcciones: a dónde va; control: las órdenes",
  },
  {
    title: "Clasifica siete aparatos",
    level: "basico",
    lesson: 6,
    kind: CORTAS,
    statement: "Di si son de entrada, de salida o de entrada/salida, o si no son periféricos: escáner, tarjeta de red, proyector, procesador, memoria USB, lector de código de barras y pantalla táctil.",
    steps: [
      s(renglones("procesador: no es periférico"), "Quitamos primero lo que es una parte del propio ordenador."),
      s(renglones("escáner; lector: entrada"), "Buscamos los que solo mandan datos a la memoria."),
      s(renglones("proyector: salida"), "Buscamos los que solo reciben datos de ella."),
      s(renglones("tarjeta de red; USB; táctil: entrada/salida"), "Nos quedan los que hacen las dos cosas."),
    ],
    answer: "Entrada: escáner y lector; salida: proyector; E/S: red, USB y táctil; el procesador no lo es",
  },
  // ── Procesador y buses ──────────────────────────────────────────────────
  {
    title: "Seguir un programa de cuatro instrucciones",
    level: "medio",
    lesson: 2,
    kind: CPU,
    statement: "En la memoria, la posición 10 guarda un 8; la 11, un 3, y la 12, un 0. La CPU ejecuta CARGA 10, RESTA 11, SUMA 10 y GUARDA 12, con un registro A. CARGA copia la posición en A, y GUARDA copia A en la posición. ¿Cuánto vale A tras cada instrucción y qué queda en la 12?",
    steps: [
      s(renglones("CARGA 10: A = 8"), "Leemos la primera instrucción y copiamos en A lo que hay en la posición 10."),
      s(renglones("RESTA 11: A = 8 - 3 = 5"), "La ALU resta a A el contenido de la 11, no el número 11."),
      s(renglones("SUMA 10: A = 5 + 8 = 13"), "Volvemos a usar la posición 10, que sigue teniendo un 8."),
      s(renglones("GUARDA 12: posición 12 = 13"), "Copiamos A en la posición 12. El 0 que había se pierde, y A sigue valiendo 13."),
    ],
    answer: "A vale 8, 5, 13 y 13; en la posición 12 queda un 13",
  },
  {
    title: "¿Qué va por cada bus?",
    level: "medio",
    lesson: 4,
    kind: CPU,
    statement: "La posición 40 guarda un 25. La CPU la lee, le suma 1 y guarda el resultado en la misma posición. Indica qué lleva cada bus en cada acceso a la memoria.",
    steps: [
      s(renglones("direcciones: 40", "control: leer", "datos: 25"), "Primer acceso, una lectura: el 25 viaja de la memoria a la CPU."),
      s(renglones("25 + 1 = 26"), "La ALU suma dentro de la CPU. En este paso no se usa la memoria."),
      s(renglones("direcciones: 40", "control: escribir", "datos: 26"), "Segundo acceso, una escritura: el 26 viaja de la CPU a la memoria."),
    ],
    answer: "Lectura: 40, leer, 25; escritura: 40, escribir, 26",
  },
  // ── Capacidad de la memoria ─────────────────────────────────────────────
  {
    title: "Una memoria con 16 líneas de dirección",
    level: "basico",
    lesson: 3,
    kind: MEMORIA,
    statement: "Una memoria tiene 16 líneas de dirección y cada posición guarda 8 bits. ¿Cuántas posiciones tiene, cuál es la dirección de la última y qué capacidad tiene en KB?",
    steps: [
      s(r`\text{posiciones} = 2^{n} = 2^{16} = 65536`, "Elevamos 2 al número de líneas."),
      s(r`\text{última} = 2^{n} - 1 = 65535`, "Restamos 1, porque la primera es la 0."),
      s(r`\text{capacidad} = 65536 \cdot 1 = 65536\ \text{bytes}`, "Multiplicamos por el tamaño de cada posición: 8 bits son 1 byte."),
      s(r`65536 / 1024 = 64\ \text{KB}`, "Dividimos entre 1024 para pasar a KB."),
    ],
    answer: "65536 posiciones, de la 0 a la 65535; 64 KB",
  },
  {
    title: "¿Cuántas líneas hacen falta para 4 GB?",
    level: "medio",
    lesson: 3,
    kind: MEMORIA,
    statement: "Una memoria de 4 GB guarda un byte en cada posición. ¿Cuántas líneas necesita el bus de direcciones?",
    steps: [
      s(r`1\ \text{GB} = 2^{10} \cdot 2^{10} \cdot 2^{10} = 2^{30}\ \text{bytes}`, "Pasamos de GB a MB, de MB a KB y de KB a bytes."),
      s(r`4\ \text{GB} = 2^{2} \cdot 2^{30} = 2^{32}\ \text{bytes}`, "Escribimos el 4 como potencia de 2 y sumamos los exponentes."),
      s(r`2^{n} = 2^{32} \Rightarrow n = 32`, "Hay una posición por byte, así que igualamos y leemos el exponente."),
    ],
    answer: "32 líneas",
  },
  {
    title: "Canciones en una memoria de 2 GB",
    level: "basico",
    lesson: 3,
    kind: MEMORIA,
    statement: "Pasa 2 GB de memoria a MB y a KB. ¿Cuántas canciones de 4 MB caben?",
    steps: [
      s(r`2 \cdot 1024 = 2048\ \text{MB}`, "Bajamos una unidad: multiplicamos por 1024."),
      s(r`2048 \cdot 1024 = 2097152\ \text{KB}`, "Bajamos otra: multiplicamos otra vez por 1024."),
      s(r`2048 / 4 = 512`, "Dividimos el total entre lo que ocupa una canción, las dos cosas en MB."),
    ],
    answer: "2048 MB; 2097152 KB; 512 canciones",
  },
  // ── Reloj y velocidades ─────────────────────────────────────────────────
  {
    title: "Un procesador a 2,5 GHz",
    level: "medio",
    lesson: 2,
    kind: TIEMPOS,
    statement: "Un procesador trabaja a 2,5 GHz y gasta de media 5 ciclos por instrucción. ¿Cuánto dura un ciclo? ¿Cuántas instrucciones ejecuta en un milisegundo?",
    steps: [
      s(r`T = \dfrac{1}{f} = \dfrac{1}{2{,}5 \cdot 10^{9}} = 0{,}4 \cdot 10^{-9}\ \text{s} = 0{,}4\ \text{ns}`, "Calculamos el inverso de la frecuencia, en hercios."),
      s(r`\text{ciclos} = f \cdot t = 2{,}5 \cdot 10^{9} \cdot 10^{-3} = 2500000`, "Contamos los ciclos de un milisegundo."),
      s(r`\text{instrucciones} = \dfrac{2500000}{5} = 500000`, "Dividimos entre los ciclos que gasta cada una."),
    ],
    answer: "0,4 ns por ciclo; 500000 instrucciones por milisegundo",
  },
  {
    title: "Esperar al disco o a la RAM",
    level: "medio",
    lesson: 5,
    kind: TIEMPOS,
    statement: "Un disco duro tarda 10 ms en encontrar un dato, y la RAM, 100 ns. ¿Cuántas veces más tarda el disco?",
    steps: [
      s(r`1\ \text{ms} = 10^{-3}\ \text{s};\quad 1\ \text{ns} = 10^{-9}\ \text{s}`, "Escribimos las dos unidades en segundos."),
      s(r`1\ \text{ms} = 10^{6}\ \text{ns} \Rightarrow 10\ \text{ms} = 10^{7}\ \text{ns}`, "Pasamos el tiempo del disco a nanosegundos."),
      s(r`\dfrac{10^{7}}{10^{2}} = 10^{5} = 100000`, "Dividimos los dos tiempos, ya en la misma unidad."),
    ],
    answer: "100000 veces más",
  },
  {
    title: "Copiar una carpeta: disco duro o SSD",
    level: "basico",
    lesson: 5,
    kind: TIEMPOS,
    statement: "Se copia una carpeta de 30000 MB. Un disco duro escribe a 100 MB/s y un SSD, a 500 MB/s. ¿Cuánto tarda cada uno? ¿Cuántas veces es más rápido el SSD?",
    steps: [
      s(r`t_1 = \dfrac{\text{tamaño}}{v_1} = \dfrac{30000}{100} = 300\ \text{s}`, "Dividimos el tamaño entre la velocidad del disco duro: son 5 minutos."),
      s(r`t_2 = \dfrac{\text{tamaño}}{v_2} = \dfrac{30000}{500} = 60\ \text{s}`, "Hacemos lo mismo con el SSD: un minuto."),
      s(r`\dfrac{t_1}{t_2} = \dfrac{300}{60} = 5`, "Comparamos los dos tiempos."),
    ],
    answer: "5 minutos y 1 minuto; el SSD es 5 veces más rápido",
  },
  {
    title: "Una descarga de 1500 MB",
    level: "medio",
    lesson: 5,
    kind: TIEMPOS,
    statement: "Una conexión a Internet es de 100 Mb/s, megabits por segundo. ¿Cuánto tarda, como mínimo, en descargar un fichero de 1500 MB, megabytes?",
    steps: [
      s(r`1\ \text{B} = 8\ \text{b}`, "Nos fijamos en la letra: B es byte y b es bit."),
      s(r`v = \dfrac{100}{8} = 12{,}5\ \text{MB/s}`, "Pasamos la velocidad a megabytes por segundo."),
      s(r`t = \dfrac{\text{tamaño}}{v} = \dfrac{1500}{12{,}5} = 120\ \text{s}`, "Dividimos el tamaño entre la velocidad."),
    ],
    answer: "120 s, es decir, 2 minutos",
  },
  // ── Redes y direcciones IP ──────────────────────────────────────────────
  {
    title: "La dirección IP 168.192.0.259",
    level: "basico",
    lesson: 8,
    kind: REDES,
    source: EXAMEN,
    statement: "Verdadero o falso. La dirección IP 168.192.0.259: a) no es válida porque debería comenzar por 192.168; b) no es válida porque contiene un cero; c) no es válida debido al último número, 259; d) no es válida por los tres motivos anteriores; e) sería válida si cambiamos el 0 por un número mayor que 0.",
    steps: [
      s(renglones("156.35.14.7 también es válida"), "a) Falsa: una IP puede empezar por otros números."),
      s(renglones("0: está entre 0 y 255"), "b) Falsa: el cero es un valor permitido."),
      s(renglones("255 = 11111111", "259: necesita 9 bits"), "c) Verdadera: cada número tiene 8 bits y no puede pasar de 255."),
      s(renglones("d) exige a), b) y c)"), "d) Falsa: solo es cierto uno de los tres motivos."),
      s(renglones("168.192.1.259: sigue el 259"), "e) Falsa: el problema no era el 0."),
    ],
    answer: "Solo la c) es verdadera",
  },
  {
    title: "¿Qué es un DNS?",
    level: "basico",
    lesson: 8,
    kind: REDES,
    source: EXAMEN,
    statement: "Verdadero o falso. Un DNS: a) es un switch que sirve para interconectar equipos; b) sirve para resolver nombres de dominio; c) sería, por ejemplo, el 8.8.8.8; d) son las iniciales de Denial Network Software; e) se aplica tanto a routers como a switches.",
    steps: [
      s(renglones("switch: une equipos", "DNS: traduce nombres"), "a) Falsa: el DNS es un servicio, no un aparato para conectar cables."),
      s(renglones("www.ejemplo.es: 156.35.33.105"), "b) Verdadera: resolver un nombre es encontrar su IP."),
      s(renglones("8.8.8.8: servidor DNS público"), "c) Verdadera: es la dirección de un servidor DNS muy conocido."),
      s(renglones("Domain Name System"), "d) Falsa: significa sistema de nombres de dominio."),
      s(renglones("nombre: IP"), "e) Falsa: no es una propiedad de los aparatos, sino un servicio de la red."),
    ],
    answer: "a) F; b) V; c) V; d) F; e) F",
  },
  {
    title: "La red de una IP, en binario",
    level: "medio",
    lesson: 8,
    kind: REDES,
    statement: "Un ordenador tiene la IP 192.168.5.77 y la máscara 255.255.255.0. Calcula la dirección de su red haciendo el and bit a bit del tercer y del cuarto número.",
    steps: [
      s(renglones("192 and 255 = 192", "168 and 255 = 168"), "Donde la máscara es 255, todos sus bits son 1 y el número se queda igual."),
      s(renglones("00000101 and 11111111 = 00000101"), "El tercero, 5, tampoco cambia."),
      s(renglones("01001101 and 00000000 = 00000000"), "El cuarto, 77, se hace 0: un and con 0 siempre da 0."),
      s(renglones("red: 192.168.5.0"), "Juntamos los cuatro números. El 77 es el número del equipo dentro de ella."),
    ],
    answer: "192.168.5.0",
  },
  {
    title: "¿Están en la misma red?",
    level: "medio",
    lesson: 8,
    kind: REDES,
    statement: "Dos ordenadores tienen las IP 10.0.3.15 y 10.0.7.20. ¿Están en la misma red si la máscara es 255.255.255.0? ¿Y si es 255.255.0.0?",
    steps: [
      s(renglones("10.0.3.15: red 10.0.3.0", "10.0.7.20: red 10.0.7.0"), "Con la primera máscara copiamos tres números y ponemos 0 en el cuarto."),
      s(renglones("10.0.3.0 y 10.0.7.0: distintas"), "Comparamos: no coinciden, así que necesitan un router para comunicarse."),
      s(renglones("10.0.3.15: red 10.0.0.0", "10.0.7.20: red 10.0.0.0"), "Con la segunda copiamos solo dos números. Ahora sí coinciden."),
    ],
    answer: "Con 255.255.255.0, no; con 255.255.0.0, sí",
  },
  {
    title: "La red de un aula",
    level: "basico",
    lesson: 7,
    kind: REDES,
    statement: "Un aula tiene 20 ordenadores fijos con cable y quiere dar conexión a los portátiles y móviles de los alumnos. Todos deben poder salir a Internet. ¿Qué aparatos hacen falta y para qué? ¿Qué tipo de red es la del aula?",
    steps: [
      s(renglones("switch: los 20 fijos"), "Unimos los equipos cercanos con cable."),
      s(renglones("punto de acceso: portátiles y móviles"), "Damos WiFi a los que no llevan cable. Se conecta al switch, y todos quedan en la misma red."),
      s(renglones("router: el aula e Internet"), "Ponemos un router para pasar de la red del aula a la de fuera."),
      s(renglones("aula: LAN", "Internet: WAN"), "Miramos el alcance: una sala es una red local."),
    ],
    answer: "Un switch, un punto de acceso y un router; es una LAN",
  },
  {
    title: "El ordenador que no sale a Internet",
    level: "reto",
    lesson: 8,
    kind: REDES,
    statement: "En una red, el router tiene la IP 192.168.1.1. Un ordenador está configurado así: IP 192.168.1.40, máscara 255.255.255.0, puerta de enlace 192.168.2.1 y DNS 8.8.8.8. Ve a los demás equipos de su red, pero no sale a Internet. ¿Qué dato está mal?",
    steps: [
      s(renglones("IP: red 192.168.1.0", "router: red 192.168.1.0"), "Comprobamos la IP y la máscara: el ordenador está en la misma red que el router. Por eso ve a los demás."),
      s(renglones("puerta de enlace: red 192.168.2.0"), "Calculamos la red de la puerta de enlace: es otra, así que el ordenador no llega hasta ella."),
      s(renglones("8.8.8.8: válida, en otra red"), "Revisamos el DNS: es correcto. Puede estar fuera, porque se llega a él por el router."),
      s(renglones("puerta de enlace: 192.168.1.1"), "Corregimos el dato con la IP del router."),
    ],
    answer: "La puerta de enlace: tiene que ser 192.168.1.1",
  },
];

/** El esquema terminado, con sus buses. */
const Arquitectura: ExerciseFigure = function Arquitectura() {
  return <EsquemaFigure beat={2} />;
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => (e.steps.some((p) => p.fig) ? Arquitectura : null));

export default function HardwareEjercicios() {
  return (
    <ExerciseNotebook id="inf5-ejercicios" title="El ordenador: hardware y redes" level="Fundamentos de Informática; Tema 5" exercises={EXERCISES} figures={FIGURES} />
  );
}

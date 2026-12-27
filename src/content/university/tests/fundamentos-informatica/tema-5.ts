import { renglones } from "@/components/lesson/notebook/uni-inf/tema5";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 5. El ordenador: hardware y redes: preguntas cortas de Von Neumann, memoria, buses, periféricos, redes e IP. */
export const TEMA_5: TestQuestion[] = [
  {
    id: "i5-programa",
    lesson: "las-partes-de-un-ordenador",
    q: "En la arquitectura de Von Neumann, ¿qué guarda la memoria principal?",
    options: ["Solo los programas", "Solo los datos", "Los programas que se ejecutan y sus datos", "Los ficheros, también con el ordenador apagado"],
    answer: 2,
    steps: [
      { say: "La CPU lee de la memoria principal cada instrucción:", tex: renglones("posición 0: CARGA 4") },
      { say: "Y de la misma memoria, los datos que esa instrucción usa:", tex: renglones("posición 4: 12") },
    ],
  },
  {
    id: "i5-partes-cpu",
    lesson: "el-procesador",
    q: "¿De qué partes consta la CPU?",
    options: ["Unidad de control, ALU y registros", "RAM, ROM y caché", "Bus de datos, de direcciones y de control", "Memoria, periféricos y ALU"],
    answer: 0,
    steps: [
      { say: "Para ejecutar una instrucción hace falta quien coordine y quien calcule:", tex: renglones("unidad de control; ALU") },
      { say: "Y un sitio para lo que se está usando en ese momento:", tex: renglones("registros") },
    ],
  },
  {
    id: "i5-ciclo",
    lesson: "el-procesador",
    q: "¿Qué hace la CPU en el ciclo de lectura de una instrucción?",
    options: ["Leer un fichero del disco", "Guardar el resultado en la memoria", "Hacer la operación en la ALU", "Traer la instrucción de la memoria a la unidad de control"],
    answer: 3,
    steps: [
      { say: "Cada instrucción se procesa en dos pasos:", tex: renglones("1) lectura; 2) ejecución") },
      { say: "En el primero se busca qué hay que hacer:", tex: renglones("memoria a control: SUMA 5") },
    ],
  },
  {
    id: "i5-ghz",
    lesson: "el-procesador",
    q: "Un procesador trabaja a 4 GHz y gasta 2 ciclos por instrucción. ¿Cuántas instrucciones ejecuta en un segundo?",
    options: ["8 mil millones", "2 mil millones", "4 mil millones", "2 millones"],
    answer: 1,
    steps: [
      { say: "Los GHz son miles de millones de ciclos por segundo:", tex: r`f = 4 \cdot 10^{9}` },
      { say: "Cada instrucción gasta 2:", tex: r`\dfrac{4 \cdot 10^{9}}{2} = 2 \cdot 10^{9}` },
    ],
  },
  {
    id: "i5-lineas",
    lesson: "la-memoria",
    q: "Una memoria tiene 10 líneas de dirección. ¿Cuántas posiciones tiene?",
    options: ["1024", "20", "1023", "100"],
    answer: 0,
    steps: [
      { say: "Cada línea lleva un 0 o un 1, y cada una más duplica las direcciones:", tex: r`2^{n}` },
      { say: "Con 10 líneas:", tex: r`2^{10} = 1024` },
    ],
  },
  {
    id: "i5-rom",
    lesson: "la-memoria",
    q: "¿Qué diferencia a la ROM de la RAM?",
    options: ["La ROM es volátil y la RAM no", "La ROM es más grande y guarda los ficheros", "La ROM solo se lee y conserva su contenido sin corriente", "La ROM está dentro de la ALU"],
    answer: 2,
    steps: [
      { say: "En la RAM se lee y se escribe, y al apagar se borra:", tex: renglones("RAM: volátil") },
      { say: "La ROM guarda el arranque, que tiene que seguir ahí al encender:", tex: renglones("ROM: solo lectura; permanente") },
    ],
  },
  {
    id: "i5-bus-direcciones",
    lesson: "los-buses",
    q: "¿Qué lleva el bus de direcciones?",
    options: ["La orden de leer o de escribir", "El contenido de la memoria", "La dirección IP del ordenador", "La posición a la que va destinada la información"],
    answer: 3,
    steps: [
      { say: "Para leer o escribir en la memoria hacen falta tres cosas:", tex: renglones("qué dato", "en qué posición", "si se lee o se escribe") },
      { say: "Cada una va por su bus:", tex: renglones("datos: qué", "direcciones: dónde", "control: leer o escribir") },
    ],
  },
  {
    id: "i5-lectura",
    lesson: "los-buses",
    q: "La CPU lee la posición 7, que guarda un 30. ¿Qué viaja de la memoria a la CPU?",
    options: ["El 7, por el bus de direcciones", "El 30, por el bus de datos", "El 30, por el bus de direcciones", "La orden de leer, por el bus de control"],
    answer: 1,
    steps: [
      { say: "De la CPU salen la dirección y la orden:", tex: renglones("direcciones: 7; control: leer") },
      { say: "La memoria contesta con el contenido:", tex: renglones("datos: 30") },
    ],
  },
  {
    id: "i5-orden",
    lesson: "de-los-registros-al-disco",
    q: "¿Qué lista va de la memoria más rápida a la más lenta?",
    options: ["RAM, caché, registros, SSD", "SSD, RAM, caché, registros", "Registros, caché, RAM, SSD", "Caché, registros, SSD, RAM"],
    answer: 2,
    steps: [
      { say: "Cuanto más cerca de la CPU, más rápida:", tex: renglones("registros; caché") },
      { say: "Después van la memoria principal y el almacenamiento:", tex: renglones("RAM; SSD; disco duro") },
    ],
  },
  {
    id: "i5-ssd",
    lesson: "de-los-registros-al-disco",
    q: "¿En qué se basa un disco de estado sólido (SSD)?",
    options: ["En chips de memoria flash", "En platos magnéticos que giran", "En un láser que lee surcos", "En memoria RAM con una pila"],
    answer: 0,
    steps: [
      { say: "Se compara con los otros dos tipos de disco:", tex: renglones("disco duro: magnetismo", "DVD: láser") },
      { say: "El SSD no tiene piezas móviles y conserva los datos sin corriente:", tex: renglones("SSD: chips flash") },
    ],
  },
  {
    id: "i5-descarga",
    lesson: "de-los-registros-al-disco",
    q: "Una conexión es de 80 Mb/s (megabits por segundo). ¿Cuánto tarda como mínimo en bajar un fichero de 200 MB (megabytes)?",
    options: ["2,5 s", "25 s", "160 s", "20 s"],
    answer: 3,
    steps: [
      { say: "La velocidad está en bits, y se pasa a bytes:", tex: r`\dfrac{80}{8} = 10\ \text{MB/s}` },
      { say: "Se divide el tamaño entre la velocidad:", tex: r`\dfrac{200}{10} = 20\ \text{s}` },
    ],
  },
  {
    id: "i5-periferico",
    lesson: "perifericos",
    q: "¿Cuál de estos NO es un periférico?",
    options: ["Un disco duro interno", "La placa base", "Una impresora en red", "Un micrófono"],
    answer: 1,
    steps: [
      { say: "Un periférico comunica el ordenador con el exterior o le sirve de almacén:", tex: renglones("entrada; salida; entrada/salida") },
      { say: "La placa base es la pieza en la que se conecta todo:", tex: renglones("placa base: parte del ordenador") },
    ],
  },
  {
    id: "i5-entrada-salida",
    lesson: "perifericos",
    q: "¿Qué lista tiene solo periféricos de entrada/salida?",
    options: ["Teclado, ratón y micrófono", "Pantalla, altavoz e impresora", "Pantalla táctil, tarjeta de red y memoria USB", "Escáner, disco duro y proyector"],
    answer: 2,
    steps: [
      { say: "Tienen que enviar datos a la memoria y también recibirlos:", tex: renglones("entrada: hacia la memoria", "salida: desde la memoria") },
      { say: "Los tres de esta lista hacen las dos cosas:", tex: renglones("táctil: detecta y muestra", "red: recibe y envía", "USB: se lee y se escribe") },
    ],
  },
  {
    id: "i5-router",
    lesson: "redes",
    q: "¿Qué aparato conecta la red de una oficina con Internet?",
    options: ["Un switch", "Un router", "Un DNS", "Un puerto USB"],
    answer: 1,
    steps: [
      { say: "La oficina e Internet son redes distintas:", tex: renglones("LAN; WAN") },
      { say: "El switch une equipos de la misma red; para pasar de una a otra hace falta otro aparato:", tex: renglones("entre redes: router") },
    ],
  },
  {
    id: "i5-alcance",
    lesson: "redes",
    q: "Unos auriculares conectados a un portátil por Bluetooth forman una red de tipo…",
    options: ["PAN", "LAN", "WAN", "DNS"],
    answer: 0,
    steps: [
      { say: "Las redes se clasifican por la distancia que alcanzan:", tex: renglones("pocos metros: PAN", "un edificio: LAN", "ciudades: WAN") },
      { say: "Por Bluetooth, los auriculares se alejan solo unos metros del portátil:", tex: renglones("Bluetooth: pocos metros") },
    ],
  },
  {
    id: "i5-ip-valida",
    lesson: "direccion-ip",
    q: "¿Cuál de estas direcciones IP está bien escrita?",
    options: ["192.168.1", "156.35.300.4", "192.168.1.1.5", "10.0.0.25"],
    answer: 3,
    steps: [
      { say: "Tiene que haber cuatro números:", tex: renglones("10; 0; 0; 25") },
      { say: "Y cada uno, de 8 bits:", tex: renglones("de 0 a 255") },
    ],
  },
  {
    id: "i5-mascara",
    lesson: "direccion-ip",
    q: "Un equipo tiene la IP 172.16.8.40 y la máscara 255.255.255.0. ¿Cuál está en su misma red?",
    options: ["172.16.9.40", "172.16.8.200", "172.17.8.40", "8.8.8.40"],
    answer: 1,
    steps: [
      { say: "Con esa máscara, la red la marcan los tres primeros números:", tex: renglones("172.16.8.0") },
      { say: "Solo una opción empieza igual:", tex: renglones("172.16.8.200: red 172.16.8.0") },
    ],
  },
  {
    id: "i5-dns",
    lesson: "direccion-ip",
    q: "¿Para qué sirve un servidor DNS?",
    options: ["Para unir los equipos de una sala", "Para dar WiFi a los portátiles", "Para traducir nombres como www.ejemplo.es a su dirección IP", "Para proteger el ordenador de los virus"],
    answer: 2,
    steps: [
      { say: "Los mensajes se envían a una IP, pero se escribe un nombre:", tex: renglones("www.ejemplo.es") },
      { say: "Alguien tiene que hacer la traducción:", tex: renglones("DNS: 156.35.33.105") },
    ],
  },
];

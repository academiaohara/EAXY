import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 5 de Fundamentos de Informática, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const E01_DOUBTS: Pages = [
  [d("movil", "¿Un móvil también es un ordenador?", "Sí: tiene procesador, memoria, almacenamiento y pantalla. Cambian el tamaño y el consumo.", "También lo son una consola o el control de una lavadora, hechos para un solo uso.")],
  [
    d("central", "¿Memoria central es lo mismo?", "Sí: principal, central y primaria son nombres de la misma memoria, la RAM.", "La secundaria es la otra: discos, SSD, memorias USB."),
    d("disco-donde", "¿Dónde va el disco duro?", "Con los periféricos. No es la memoria principal, aunque guarde datos.", "La CPU no ejecuta un programa directamente desde el disco."),
  ],
  [d("distingue", "¿Cómo sabe si es una instrucción o un dato?", "Por el momento en que lo lee. Lo que trae en el ciclo de lectura lo toma como instrucción.", "Los bits por sí solos no lo dicen.")],
  [d("orden-dibujo", "¿Importa dónde ponga cada caja?", "No. Importa que estén las cinco partes, con su nombre, y que los buses las unan.", "Dentro de la CPU, no olvides los registros.")],
  [d("ual-control", "¿Cómo distingo control y ALU?", "La ALU hace cuentas y comparaciones. La unidad de control no calcula: dirige.", "Las dos están dentro de la CPU.")],
];

export const E02_DOUBTS: Pages = [
  [
    d("nucleos", "¿Qué es un núcleo?", "Una CPU casi completa, con su control, su ALU y sus registros. Un procesador de 8 núcleos lleva ocho.", "Por eso es falso que con varias CPU ya no haga falta la ALU: cada una lleva la suya."),
    d("registro-fila", "¿Un registro es una fila de una tabla?", "Eso es en bases de datos. Aquí es una casilla de memoria dentro de la CPU.", "Es la misma palabra con dos significados."),
  ],
  [d("python-inst", "¿Una línea de Python es una instrucción?", "No: una línea acaba convertida en muchas instrucciones de la CPU.", "La CPU solo entiende código máquina, que son bits.")],
  [d("ciclo-dos", "¿El ciclo de reloj es el de instrucción?", "No. El de reloj es un pulso; una instrucción puede gastar varios.", "Por eso se divide entre los ciclos de cada instrucción.")],
  [d("ghz-segundos", "¿Cuánto dura un ciclo a 1 GHz?", "Una milmillonésima de segundo: un nanosegundo, ns.", "A 2 GHz, la mitad.")],
  [d("suma-vale", "¿Puedo empezar con SUMA en vez de CARGA?", "Sí: A vale 0, y sumarle 12 lo deja en 12.", "Cualquier programa que deje un 7 en la posición 6 está bien.")],
];

export const E03_DOUBTS: Pages = [
  [d("palabra-byte", "¿Una palabra es un byte?", "Solo si es de 8 bits. En los ordenadores de hoy suele ser de 64.", "Un byte son siempre 8 bits; la palabra depende de la máquina.")],
  [d("menos-uno", "¿Por qué la última no es 2ⁿ?", "Porque se empieza a contar en 0. Con ocho posiciones, van de la 0 a la 7.", "Pasa lo mismo con las listas de Python.")],
  [
    d("acceso-aleatorio", "¿Por qué se llama «de acceso aleatorio»?", "Porque se puede ir a cualquier posición, en cualquier orden, y se tarda lo mismo.", "En una cinta habría que pasar antes por todo lo anterior."),
    d("rom-actualiza", "¿La BIOS no se puede actualizar?", "Hoy sí: va en una memoria flash. Se cuenta como ROM porque en el uso normal solo se lee.", "La versión moderna de la BIOS se llama UEFI."),
  ],
  [d("mil-1024", "¿1 KB son 1000 o 1024 bytes?", "En la memoria, 1024, porque es una potencia de 2. En discos y redes se suele contar de 1000 en 1000.", "Usa el que diga el enunciado; si habla de memoria, 1024.")],
  [d("dos-bytes", "¿De dónde salen los 16 bits?", "Cada posición guarda 2 bytes, y cada byte son 8 bits.", "Después divide 4096 bytes entre 2 para saber las posiciones.")],
];

export const E04_DOUBTS: Pages = [
  [
    d("tres-cables", "¿Un bus es un solo cable?", "No: son varias líneas en paralelo, y cada una lleva un bit.", "Un bus de 32 bits lleva 32 a la vez."),
    d("usb-bus", "¿El USB es un bus?", "Sí, la B es de «bus». Conecta periféricos, pero no es uno de los tres de esta pregunta.", "Los tres del examen son datos, direcciones y control."),
  ],
  [d("copia", "¿La posición se queda vacía al leer?", "No. Leer copia el dato; la memoria sigue teniendo el suyo.", "Una posición nunca está vacía: siempre hay unos bits.")],
  [d("dir-sentido", "¿La dirección puede ir hacia la CPU?", "En este esquema, no: es la CPU la que pide, y la memoria solo contesta con datos.", "El de datos es el único de doble sentido en el dibujo.")],
  [d("cuanto-escribo", "¿Tengo que escribir mucho?", "No: el nombre y la función de cada uno. Tres frases bastan.", "Un dibujo con la CPU, la memoria y los tres buses ayuda.")],
  [d("trece", "¿Cómo pongo el 13 en binario?", "Suma pesos hasta llegar: 8 + 4 + 1.", "Es lo que se vio en el Tema 1.")],
];

export const E05_DOUBTS: Pages = [
  [
    d("cache-grande", "¿Por qué no es todo caché?", "Porque es muy cara y ocupa mucho sitio en el chip. Con poca basta: casi siempre se repiten los mismos datos.", "Suele tener unos pocos MB, y la RAM, varios GB."),
    d("cuanto-lento", "¿Cuánto más lento es un disco duro?", "Se mide en milisegundos, y la RAM, en nanosegundos: de cien mil a un millón de veces más.", "Un milisegundo es un millón de nanosegundos."),
  ],
  [d("suspender", "¿Al suspender se borra la RAM?", "No: el ordenador sigue dándole un poco de corriente.", "Se borra al apagarlo del todo o al quedarse sin batería.")],
  [d("flash-ram", "¿La memoria flash es RAM?", "No. Las dos son chips, pero la flash conserva los datos sin corriente y es más lenta.", "Por eso un SSD es almacenamiento y no memoria principal.")],
  [d("mb-mbit", "¿Por qué descargo a 12 si tengo 100?", "Porque 100 son megabits por segundo y el navegador enseña megabytes: 100 entre 8 son 12,5.", "Fíjate en la b: minúscula, bit; mayúscula, byte.")],
  [d("ssd-ram", "¿El SSD no es tan rápido como la RAM?", "No: es más rápido que un disco duro, pero mucho más lento que la RAM.", "Por eso los programas se siguen cargando en ella.")],
];

export const E06_DOUBTS: Pages = [
  [d("punto-vista", "¿La pantalla no es de entrada, si la veo?", "Se mira desde el ordenador: los datos salen de él hacia la pantalla.", "Entrada es lo que le llega al ordenador; salida, lo que sale de él.")],
  [d("driver", "¿Controlador y driver son lo mismo?", "En la calle se usan igual. En la asignatura, el controlador de dispositivo es la pieza y el driver, el programa.", "El driver se ve en el Tema 6, con el sistema operativo.")],
  [d("usb-lapiz", "¿Una memoria USB es un periférico?", "Sí, de entrada/salida: se lee y se escribe en ella.", "Que se llame «memoria» no la hace parte de la memoria principal.")],
  [d("webcam", "¿Y una cámara?", "De entrada: manda imágenes al ordenador.", "Unos cascos con micrófono serían de entrada/salida.")],
  [d("ram-no", "¿Por qué la RAM no y el disco sí?", "Porque la RAM es la memoria principal, una de las partes del esquema. El disco se conecta a través de la entrada/salida.", "La CPU trabaja con la RAM; el disco es un almacén aparte.")],
];

export const E07_DOUBTS: Pages = [
  [d("mejor", "¿Cable o WiFi?", "El cable suele ser más rápido y estable; el WiFi, más cómodo.", "En la misma red puede haber de los dos.")],
  [
    d("sin-switch", "¿En casa no tengo switch?", "Lo tienes dentro del router: son los conectores donde enchufas los cables.", "Por eso se dice que es un aparato híbrido."),
    d("modem", "¿Y el módem?", "Adapta la señal a la línea del proveedor. Hoy suele ir también dentro del router de casa.", "El router decide el camino; el módem solo adapta la señal."),
  ],
  [d("wifi-pan", "¿El WiFi es una PAN?", "No: cubre una casa o una oficina, así que es una red local.", "Bluetooth, con pocos metros, es el ejemplo de PAN.")],
  [d("gateway", "¿Qué es una puerta de enlace?", "El aparato por el que se pasa de una red a otra. Casi siempre es el router.", "En inglés, gateway. Sale en la lección siguiente.")],
  [d("dos-routers", "¿Podría poner un router en cada sala?", "Serían redes distintas, y el enunciado pide una sola red local.", "Dentro de una red basta con un switch o un punto de acceso.")],
];

export const E08_DOUBTS: Pages = [
  [
    d("empieza-192", "¿Tiene que empezar por 192.168?", "No. Esas se usan dentro de las redes locales, pero hay muchas más, como 156.35.14.7.", "Que una IP sea válida depende solo de que haya cuatro números de 0 a 255."),
    d("ipv6", "¿No hay otras IP con letras?", "Sí, las de la versión 6, de 128 bits, en hexadecimal. En el examen se usan las de 32.", "Se inventaron porque las de 32 bits se quedaban cortas."),
  ],
  [d("cero-final", "¿Qué equipo es el 156.35.33.0?", "Con esa máscara, ninguno: es el nombre de la red entera.", "Está bien escrita, pero no se le pone a un ordenador.")],
  [d("sin-dns", "¿Sin DNS no hay Internet?", "Sí hay conexión, pero tendrías que escribir la IP de cada página.", "Si falla el DNS, parece que no va nada, porque casi todo se pide por su nombre.")],
  [d("mascara-otra", "¿Y si la máscara es 255.255.0.0?", "Entonces solo cuentan los dos primeros números, y caben muchos más equipos en la red.", "192.168.1.20 y 192.168.2.35 pasarían a estar en la misma.")],
  [d("dns-lejos", "¿El DNS puede estar en otra red?", "Sí: se llega a él a través de la puerta de enlace.", "La que tiene que estar en tu misma red es la puerta de enlace.")],
];

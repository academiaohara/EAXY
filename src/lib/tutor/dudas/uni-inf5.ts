import { renglones } from "@/components/lesson/notebook/uni-inf/tema5";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Fundamentos de Informática: dudas de alumno de cada ejercicio del cuaderno `inf5-ejercicios` (Tema 5,
 * hardware y redes; `ejercicios/uni-inf/HardwareEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Fundamentos de Informática";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uinf5-${slug}`,
  setId: "inf5-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uinf5-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_INF5: ExerciseDoubts[] = [
  ejercicio(0, "von-neumann", [
    ["¿Y el programa que está en el disco?", [["En el disco lo tenemos guardado, pero parado.", renglones("disco: navegador instalado")], ["Al abrirlo, lo copiamos en la memoria principal.", renglones("RAM: navegador en marcha")]], "Un programa solo se ejecuta desde la memoria principal."],
    ["¿Los ficheros no son datos?", [["Sí, pero los guardamos en el disco para más tarde.", renglones("nota.txt: en el disco")], ["Cuando los usamos, pasan a la memoria principal.", renglones("nota.txt abierta: en la RAM")]], "La frase falla por la palabra «siempre»."],
    ["¿Un monitor es un periférico aunque venga pegado?", [["Pensamos en un portátil: la pantalla va unida a la caja.", renglones("pantalla: salida")], ["Miramos qué hace, no dónde está.", renglones("memoria a pantalla")]], "Sí: comunica el ordenador contigo."],
    ["¿Qué es el registro de dirección?", [["En él ponemos la posición que se quiere leer o escribir.", renglones("registro de dirección: 40")], ["El contenido lo pasamos por otro registro, el de datos.", renglones("registro de datos: 25")]], "Uno guarda el dónde y el otro, el qué."],
    ["¿Un procesador distinto no cambia el esquema?", [["Cambiamos el modelo de la CPU y las instrucciones que entiende.", renglones("CPU de Apple; CPU de Intel")], ["Las partes las seguimos encontrando todas.", renglones("control; ALU; registros; memoria; buses")]], "El esquema es el mismo con piezas distintas."],
  ]),
  ejercicio(1, "memoria-buses-red", [
    ["¿Los datos no necesitan la dirección?", [["Sí, usamos las dos cosas a la vez, cada una por su bus.", renglones("direcciones: 6", "datos: 13")]], "Hacen falta los dos, pero los datos solo van por el suyo."],
    ["¿Se borra también lo que he guardado?", [["Al guardar un documento, lo copiamos en el disco.", renglones("RAM: se borra", "disco: se conserva")]], "Solo perdemos lo que no se había guardado."],
    ["¿Un switch no sirve para lejos?", [["Con un switch unimos equipos de la misma red.", renglones("sala; edificio")], ["Para llegar a otra red necesitamos quien busque el camino.", renglones("casa a Internet: router")]], "Para equipos distantes, router."],
    ["¿No es la dirección de una red?", [["Con máscara 255.255.255.0, el 0 final nos señala la red entera.", renglones("red: 156.35.14.0")], ["La pregunta solo nos pide si está bien escrita.", renglones("cuatro números de 0 a 255")]], "Es correcta, aunque con esa máscara no se le pondría a un ordenador."],
  ]),
  ejercicio(2, "bios-discos", [
    ["¿El sistema operativo es obligatorio?", [["Sin ningún programa, solo tenemos piezas con corriente.", renglones("hardware sin software: no hace nada")]], "Hace falta algún software; en un ordenador normal, el sistema operativo."],
    ["¿Si la mitad es cierta, vale media?", [["Leemos la frase entera: tiene que ser verdad de principio a fin.", renglones("V and F = F")]], "Con una parte falsa, la frase es falsa."],
    ["¿Y el router de casa, que une cosas cercanas?", [["Dentro de esa caja tenemos varios aparatos.", renglones("router + switch + punto de acceso")], ["Con la parte de switch unimos los equipos de casa.", renglones("Internet: la parte de router")]], "El router, como tal, une redes."],
    ["¿Una memoria USB es como un SSD?", [["En las dos encontramos chips flash.", renglones("USB; tarjeta SD; SSD: flash")], ["El SSD lo hacemos más rápido, para sustituir al disco.", renglones("SSD: dentro del ordenador")]], "Guardan los bits igual."],
  ]),
  ejercicio(3, "placa-palabra-ual", [
    ["¿La memoria no se conecta como un periférico?", [["Si hablamos de la memoria principal, va unida a los buses.", renglones("RAM: parte del ordenador")], ["Una memoria USB la conectamos por un puerto.", renglones("USB: periférico")]], "«Memoria» sola es la principal, y no es un periférico."],
    ["¿Todas las posiciones miden lo mismo?", [["Dentro de una memoria, las hacemos todas iguales.", renglones("0: 8 bits", "1: 8 bits")]], "Sí: por eso se habla del tamaño de palabra de una memoria."],
    ["¿Qué significa UAL?", [["Leemos las iniciales en español.", renglones("unidad aritmético-lógica")], ["En inglés las tenemos en otro orden.", renglones("arithmetic logic unit: ALU")]], "Es la misma parte con dos siglas."],
  ]),
  ejercicio(4, "dibujar-arquitectura", [
    ["¿Hay que poner los registros?", [["Los dibujamos dentro de la CPU, porque son una de sus partes.", renglones("CPU: control; ALU; registros")]], "Sí: es lo que más se olvida."],
    ["¿Pongo también la ROM?", [["Podemos añadirla junto a la RAM.", renglones("RAM: programas y datos", "ROM: arranque")]], "Es un buen detalle, pero lo imprescindible es la memoria principal."],
    ["¿El disco duro va en la memoria?", [["Lo ponemos con los periféricos, como almacenamiento.", renglones("disco: entrada/salida")]], "No: la memoria del esquema es la principal."],
    ["¿Dibujo un bus o tres?", [["Con una línea ancha nos vale si escribimos los tres nombres.", renglones("datos; direcciones; control")]], "Uno rotulado basta; tres separados es más claro."],
  ]),
  ejercicio(5, "tipos-de-buses", [
    ["¿Un cable USB es un bus de estos?", [["El USB lo usamos para conectar periféricos por fuera.", renglones("ratón; teclado; impresora")], ["Aquí nos preguntan por los que unen la CPU con el resto.", renglones("datos; direcciones; control")]], "No: la respuesta son esos tres."],
    ["¿Por qué va en los dos sentidos?", [["Al leer, traemos el dato a la CPU.", renglones("memoria a CPU")], ["Al escribir, lo llevamos a la memoria.", renglones("CPU a memoria")]], "Depende de si se lee o se escribe."],
    ["¿Por qué va en un solo sentido?", [["La posición la elegimos siempre desde la CPU.", renglones("CPU: «la 40»")], ["La memoria nos contesta con datos, no con direcciones.", renglones("memoria: «25»")]], "La memoria no pide nada: solo responde."],
    ["¿Qué pasaría sin el bus de control?", [["Tendríamos una dirección y un dato, pero ninguna orden.", renglones("40; 25: ¿leer o escribir?")]], "La memoria no sabría qué hacer con ellos."],
  ]),
  ejercicio(6, "clasificar-aparatos", [
    ["¿El procesador no recibe y manda datos?", [["Sí, pero nos fijamos en si comunica con el exterior.", renglones("CPU: ejecuta los programas")]], "Es el centro del ordenador, no un periférico."],
    ["¿El escáner no usa papel, como la impresora?", [["Miramos el sentido: del papel sacamos una imagen para la memoria.", renglones("escáner a memoria")], ["En la impresora vamos al revés.", renglones("memoria a impresora")]], "El escáner es de entrada y la impresora, de salida."],
    ["¿Un proyector es como una pantalla?", [["Le mandamos la imagen desde la memoria.", renglones("memoria a proyector")]], "Sí: los dos son de salida."],
    ["¿Por qué la tarjeta de red es de las dos?", [["Al enviar un mensaje, sacamos datos.", renglones("memoria a red")], ["Al abrir una página, los recibimos.", renglones("red a memoria")]], "Por una red siempre se envía y se recibe."],
  ]),
  ejercicio(7, "traza-programa", [
    ["¿Se vacía la posición 10 al cargarla?", [["Copiamos su valor en A.", renglones("A = 8")], ["En la memoria lo seguimos teniendo.", renglones("posición 10: 8")]], "No: leer no borra."],
    ["¿Por qué no restamos 11?", [["El 11 nos dice en qué posición mirar.", renglones("posición 11: 3")], ["Restamos lo que encontramos en ella.", renglones("8 - 3 = 5")]], "El número de la instrucción es una dirección."],
    ["¿Dónde se guarda el 5 intermedio?", [["Lo tenemos en el registro A, dentro de la CPU.", renglones("A = 5")], ["Al sumar, lo cambiamos por el resultado nuevo.", renglones("A = 13")]], "En el registro: para eso está."],
    ["¿Y el 0 que había en la 12?", [["Al escribir encima, lo perdemos.", renglones("12: 0", "12: 13")]], "Escribir sí borra lo anterior."],
  ]),
  ejercicio(8, "que-va-por-cada-bus", [
    ["¿Quién pone el 25 en el bus?", [["La CPU pide y la memoria nos contesta.", renglones("CPU: 40; leer", "memoria: 25")]], "La memoria, porque es una lectura."],
    ["¿Por qué no se suma en la memoria?", [["La memoria solo la usamos para guardar.", renglones("memoria: leer y escribir")], ["Las cuentas las hacemos en la ALU.", renglones("ALU: 25 + 1")]], "Por eso el dato tiene que ir a la CPU y volver."],
    ["¿Cambia la dirección al guardar?", [["Guardamos en la misma posición que habíamos leído.", renglones("leer 40; escribir 40")], ["Solo cambiamos la orden y el dato.", renglones("escribir; 26")]], "No: sigue siendo la 40."],
  ]),
  ejercicio(9, "dieciseis-lineas", [
    ["¿Por qué 2 y no 10?", [["Por cada línea mandamos un 0 o un 1.", renglones("1 línea: 2 direcciones")], ["Con cada línea más, duplicamos.", r`2 \cdot 2 \cdot 2 \cdots = 2^{16}`]], "Porque cada línea tiene dos valores."],
    ["¿Por qué no es la 65536?", [["Empezamos a contar en la 0.", r`0,\ 1,\ 2,\ \dots`], ["Con 65536 posiciones, llegamos una menos.", r`65536 - 1 = 65535`]], "La primera es la 0, así que la última es la anterior al total."],
    ["¿De dónde sale el 1?", [["Pasamos los bits de una posición a bytes.", r`8 / 8 = 1`]], "Cada posición es de 8 bits, que son 1 byte."],
    ["¿Se puede hacer con potencias?", [["Escribimos 1024 como potencia de 2.", r`1024 = 2^{10}`], ["Restamos los exponentes.", r`2^{16} / 2^{10} = 2^{6} = 64`]], "Sí, y no hace falta calcular 65536."],
  ]),
  ejercicio(10, "lineas-4-gb", [
    ["¿Por qué tres veces por 1024?", [["Bajamos de GB a MB, de MB a KB y de KB a bytes: tres saltos.", r`1024 = 2^{10}`], ["Sumamos los tres exponentes.", r`10 + 10 + 10 = 30`]], "Hay tres saltos de unidad hasta el byte."],
    ["¿Por qué se suman los exponentes?", [["Escribimos los doses que hay en cada potencia.", r`2^{2} \cdot 2^{30}`], ["Los juntamos: 2 más 30.", r`2^{32}`]], "Al multiplicar potencias de la misma base, se suman."],
    ["¿Y si cada posición fuera de 4 bytes?", [["Repartiríamos los bytes de 4 en 4.", r`2^{32} / 2^{2} = 2^{30}`], ["Necesitaríamos menos direcciones.", r`n = 30`]], "Con posiciones más grandes hacen falta menos líneas."],
  ]),
  ejercicio(11, "canciones-2-gb", [
    ["¿No son 2000 MB?", [["En la memoria contamos de 1024 en 1024.", r`2^{10} = 1024`], ["Con 1000 nos quedaríamos cortos.", r`2048 - 2000 = 48`]], "Hablando de memoria, 1024."],
    ["¿Se multiplica o se divide?", [["Pasamos a una unidad más pequeña, así que nos salen más.", renglones("1 MB: 1024 KB")]], "Hacia unidades pequeñas se multiplica."],
    ["¿Podría dividir los KB entre 4?", [["No, porque mezclaríamos KB con MB.", renglones("2097152 KB; 4 MB")], ["Antes pasaríamos la canción a KB.", r`2097152 / 4096 = 512`]], "Las dos cantidades, siempre en la misma unidad."],
  ]),
  ejercicio(12, "procesador-2-5-ghz", [
    ["¿Qué es un nanosegundo?", [["Dividimos un segundo en mil millones de partes.", r`1\ \text{ns} = 10^{-9}\ \text{s}`], ["De esas partes, un ciclo nos ocupa menos de media.", r`0{,}4\ \text{ns}`]], "La milmillonésima parte de un segundo."],
    ["¿Cómo se juntan las potencias?", [["Sumamos los exponentes: 9 y -3.", r`10^{9} \cdot 10^{-3} = 10^{6}`], ["Multiplicamos por 2,5.", r`2{,}5 \cdot 10^{6} = 2500000`]], "Un milisegundo es la milésima parte, así que quedan millones."],
    ["¿Por qué dividimos entre 5?", [["Cada instrucción nos gasta 5 ciclos.", renglones("5 ciclos: 1 instrucción", "10 ciclos: 2 instrucciones")]], "Repartimos los ciclos en grupos de 5."],
  ]),
  ejercicio(13, "disco-o-ram", [
    ["¿No falta el microsegundo?", [["Lo encontramos entre los dos: la millonésima de segundo.", renglones("mili; micro; nano")], ["De uno a otro vamos de mil en mil.", r`10^{-3};\ 10^{-6};\ 10^{-9}`]], "Está en medio, pero aquí no hace falta."],
    ["¿De dónde sale el 6?", [["Dividimos un milisegundo entre un nanosegundo.", r`\dfrac{10^{-3}}{10^{-9}}`], ["Restamos los exponentes.", r`-3 + 9 = 6`]], "En un milisegundo caben un millón de nanosegundos."],
    ["¿Es mucho o poco?", [["Lo comparamos con algo conocido: si la RAM tardara 1 segundo…", r`100000\ \text{s}`], ["…al disco le daríamos más de un día.", r`100000 / 3600 \approx 27{,}8\ \text{h}`]], "Es muchísimo: por eso los programas se cargan en la RAM."],
  ]),
  ejercicio(14, "hdd-o-ssd", [
    ["¿Cómo sé si divido o multiplico?", [["Miramos las unidades y dejamos solo los segundos.", r`\text{MB} : \text{MB/s} = \text{s}`]], "Tamaño entre velocidad da tiempo."],
    ["¿Y si copio del disco duro al SSD?", [["Tenemos que leer de uno y escribir en el otro.", renglones("leer: 100 MB/s", "escribir: 500 MB/s")], ["Nos frena el más lento.", r`30000 / 100 = 300\ \text{s}`]], "Tardaría lo que marca el disco duro."],
    ["¿Se puede saber sin los tiempos?", [["Como copiamos lo mismo, basta comparar velocidades.", r`500 / 100 = 5`]], "Sí: con el mismo tamaño sale el mismo número."],
  ]),
  ejercicio(15, "descarga-1500-mb", [
    ["¿Por qué las redes usan bits?", [["Por un cable enviamos los bits uno detrás de otro.", renglones("0 1 1 0 1…")], ["Por eso contamos cuántos pasan en un segundo.", renglones("100 millones de bits cada segundo")]], "Es la costumbre en redes; los ficheros se miden en bytes."],
    ["¿Por qué se divide entre 8?", [["Juntamos los bits de 8 en 8 para formar bytes.", r`8\ \text{b} = 1\ \text{B}`], ["Nos salen menos bytes que bits.", r`100 / 8 = 12{,}5`]], "Cada byte son 8 bits."],
    ["¿Por qué dice «como mínimo»?", [["Contamos con que la conexión va siempre al máximo.", r`12{,}5\ \text{MB/s}`], ["En la realidad la compartimos y baja a ratos.", renglones("más lenta: más tiempo")]], "Es el mejor caso posible."],
  ]),
  ejercicio(16, "ip-259", [
    ["¿Qué tienen de especial las 192.168?", [["Las usamos dentro de las redes locales.", renglones("casa; oficina")], ["En Internet encontramos muchas otras.", renglones("8.8.8.8", "156.35.14.7")]], "Son habituales en casa, pero no obligatorias."],
    ["¿Puede haber varios ceros?", [["Miramos cada número por separado: el 0 vale.", renglones("10.0.0.7: válida")]], "Sí, los que hagan falta."],
    ["¿Cómo sé que 259 necesita 9 bits?", [["Sumamos todos los pesos de 8 bits.", r`128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255`], ["Para pasar de ahí añadimos el siguiente peso.", r`256 + 2 + 1 = 259`]], "Con 8 bits el máximo es 255."],
    ["¿Si una es verdadera, la d) también?", [["Necesitamos que se cumplan los tres motivos a la vez.", renglones("F and F and V = F")], ["Nos basta un motivo falso para que falle.", renglones("a) F")]], "No: harían falta los tres."],
    ["¿Qué habría que cambiar?", [["Cambiamos el 259 por un número de 0 a 255.", renglones("168.192.0.25")]], "Solo el último número."],
  ]),
  ejercicio(17, "que-es-dns", [
    ["¿Dónde está entonces el DNS?", [["Lo encontramos en un servidor: un ordenador que responde preguntas.", renglones("¿IP de www.ejemplo.es?")], ["Le preguntamos a través de la red.", renglones("respuesta: 156.35.33.105")]], "Es un servicio que da un ordenador de la red."],
    ["¿Qué es un dominio?", [["Leemos el nombre de una página por partes.", renglones("www.ejemplo.es")], ["El dominio lo tenemos al final.", renglones("ejemplo.es")]], "Es el nombre que identifica a un sitio en Internet."],
    ["¿El DNS es una IP o un servicio?", [["Llamamos DNS al servicio.", renglones("traducir nombres")], ["También llamamos así, para abreviar, al servidor que lo da.", renglones("DNS: 8.8.8.8")]], "En la configuración se escribe la IP de ese servidor."],
    ["¿Tengo que saber qué significan las siglas?", [["Las recordamos por lo que hace.", renglones("Domain Name System", "sistema de nombres de dominio")]], "Ayuda: con ellas se descartan las frases inventadas."],
    ["¿El router no usa el DNS?", [["Con el router llevamos los mensajes a una IP.", renglones("router: IP")], ["El nombre lo hemos traducido antes.", renglones("DNS: nombre a IP")]], "Mueve los mensajes por su IP, no por el nombre."],
  ]),
  ejercicio(18, "and-binario", [
    ["¿Por qué 255 deja el número igual?", [["En binario, 255 lo escribimos con ocho unos.", renglones("11111111")], ["Con un 1, el and nos devuelve el otro bit.", renglones("1 and 1 = 1", "0 and 1 = 0")]], "Un and con 1 no cambia nada."],
    ["¿Cómo se pasa el 5 a binario?", [["Sumamos los pesos que hacen falta.", r`5 = 4 + 1`], ["Completamos con ceros hasta 8 bits.", renglones("00000101")]], "Cada número de la IP ocupa siempre 8 bits."],
    ["¿Qué información se pierde?", [["Con el 0 quitamos el número del equipo.", renglones("77: 0")], ["Nos queda solo lo común a toda la red.", renglones("192.168.5")]], "La del equipo, que es justo lo que se quería quitar."],
    ["¿Qué equipos están en esta red?", [["Dejamos fijos los tres primeros números.", renglones("192.168.5")], ["Cambiamos solo el último.", renglones("192.168.5.1 a 192.168.5.254")]], "Los que empiezan por 192.168.5."],
  ]),
  ejercicio(19, "misma-red", [
    ["¿Hay que pasarlo a binario?", [["Con 255 copiamos y con 0 ponemos 0.", renglones("3 and 255 = 3", "15 and 0 = 0")]], "No, si la máscara solo lleva 255 y 0."],
    ["¿No podrían unirse con un switch?", [["Aunque los unamos con un cable, cada uno busca su propia red.", renglones("10.0.3.0", "10.0.7.0")], ["Para pasar de una a otra necesitamos un router.", renglones("router: entre redes")]], "El switch comunica equipos de la misma red."],
    ["¿Cuál de las dos máscaras es la buena?", [["Ninguna lo es por sí sola: la elegimos al montar la red.", renglones("255.255.255.0: red pequeña", "255.255.0.0: red grande")]], "Depende de cuántos equipos quieras en la red."],
  ]),
  ejercicio(20, "red-de-un-aula", [
    ["¿Y si el switch tiene menos de 20 conectores?", [["Podemos unir dos switches entre sí.", renglones("switch 1: 12 equipos", "switch 2: 8 equipos")]], "Se ponen varios: siguen siendo una sola red."],
    ["¿El punto de acceso crea otra red?", [["Lo conectamos al switch, como un equipo más.", renglones("switch: fijos y punto de acceso")], ["Así tenemos todos en la misma red.", renglones("LAN del aula")]], "No: añade el WiFi a la red que ya hay."],
    ["¿No bastaría un router de casa?", [["Dentro llevaríamos los tres aparatos en uno.", renglones("router + switch + punto de acceso")], ["Pero tendríamos pocos conectores para 20 equipos.", renglones("suele tener 4")]], "En una casa, sí; aquí haría falta además un switch."],
    ["¿Es LAN aunque haya WiFi?", [["Miramos el alcance, no el cable.", renglones("una sala: red local")]], "Sí: con cable o sin él, es una red local."],
  ]),
  ejercicio(21, "puerta-de-enlace-mal", [
    ["¿Cómo sabemos que la IP está bien?", [["Comprobamos que sus números valen y calculamos su red.", renglones("192.168.1.40: red 192.168.1.0")], ["La comparamos con la del router.", renglones("192.168.1.1: red 192.168.1.0")]], "Es válida y está en la red del router."],
    ["¿Por qué tiene que estar en la misma red?", [["Para salir, le entregamos el mensaje a la puerta de enlace.", renglones("ordenador a router")], ["Si está fuera, no tenemos forma de llegar a ella.", renglones("para salir hay que salir")]], "Es la salida: tiene que alcanzarse desde dentro."],
    ["¿El DNS no debe ser de mi red?", [["Le preguntamos como a cualquier equipo de fuera.", renglones("ordenador; router; 8.8.8.8")]], "No hace falta: se llega a él por la puerta de enlace."],
    ["¿Y si solo fallara el DNS?", [["Escribiríamos la IP de una página y funcionaría.", renglones("156.35.33.105: sí")], ["Con el nombre no llegaríamos.", renglones("www.ejemplo.es: no")]], "Así se distingue un fallo del otro."],
  ]),
];

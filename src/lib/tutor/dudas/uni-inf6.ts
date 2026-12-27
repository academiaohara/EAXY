import { renglones } from "@/components/lesson/notebook/uni-inf/tema6";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Fundamentos de Informática: dudas de alumno de cada ejercicio del cuaderno `inf6-ejercicios` (Tema 6,
 * sistemas operativos; `ejercicios/uni-inf/SistemasEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Fundamentos de Informática";
const r = String.raw;

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uinf6-${slug}`,
  setId: "inf6-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uinf6-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_INF6: ExerciseDoubts[] = [
  ejercicio(0, "usuarios-antivirus", [
    ["¿Windows no es multiusuario?", [["En Windows y en Linux podemos crear varios usuarios.", renglones("Ana; Luis; administrador")], ["Pero la frase la hacemos falsa con un solo caso en contra.", renglones("un reloj; una cámara")]], "Lo es, pero eso no hace desaparecer los demás."],
    ["¿El administrador tampoco ve mis ficheros?", [["Al administrador le damos permisos especiales.", renglones("administrador: puede entrar")], ["Entre usuarios normales sí mantenemos la privacidad.", renglones("Luis a los de Ana: error")]], "La garantía es entre usuarios normales."],
    ["¿Y el que ya trae Windows?", [["Lo encontramos instalado desde el primer día.", renglones("Windows + antivirus")], ["Aun así, podemos cambiarlo por otro y el sistema sigue funcionando.", renglones("Windows + otro antivirus")]], "Viene con el sistema, pero no es una de sus funciones."],
    ["¿Qué hace un cortafuegos?", [["Con él decidimos qué conexiones de red dejamos pasar.", renglones("salientes: sí", "entrantes: solo algunas")]], "Controla la red; es otro programa más."],
    ["¿Qué es multitarea, entonces?", [["Llamamos multitarea a tener varios procesos en marcha.", renglones("música; editor; correo")], ["Eso lo podemos hacer con una sola persona.", renglones("usuarios: 1", "procesos: 3")]], "Son dos cuentas distintas: usuarios y procesos."],
  ]),
  ejercicio(1, "arranque-seguro", [
    ["¿Quién carga entonces el firmware?", [["Lo tenemos ya guardado en la placa base.", renglones("ROM: firmware")], ["Al encender, empezamos a ejecutarlo desde ahí.", renglones("CPU: lee el firmware")]], "Nadie: ya está en su sitio."],
    ["¿Qué pasa si un proceso se salta las normas?", [["Lo detenemos con una excepción.", renglones("proceso: error")], ["Si no la corrige, lo cerramos.", renglones("los demás procesos: siguen")]], "Se cierra ese proceso y los demás no se enteran."],
    ["¿Qué es propósito general?", [["Pensamos en una máquina que vale para cualquier programa.", renglones("ordenador: juego; editor; correo")], ["La comparamos con una que solo hace una cosa.", renglones("lavadora: lavar")]], "Lo contrario de estar hecho para una sola tarea."],
    ["¿Un virus no llega siempre por la red?", [["Muchas veces nos llega en un fichero que descargamos nosotros.", renglones("conexión saliente: permitida")], ["También lo traemos en una memoria USB.", renglones("USB: sin red")]], "No, y en esos casos el cortafuegos no lo ve."],
  ]),
  ejercicio(2, "firmware-interprete", [
    ["¿No arrancan juntos?", [["Los ejecutamos uno detrás de otro.", renglones("1) firmware", "2) gestor", "3) S.O.")]], "Se pasan el control, pero son programas distintos."],
    ["¿Y si solo hay un proceso?", [["Aun así, tenemos los del propio sistema.", renglones("programa + procesos del S.O.")], ["Entre todos ellos repartimos la CPU.", renglones("turnos")]], "Siempre hay algo que repartir."],
    ["¿No tenía un lenguaje de programación?", [["Sí: con sus órdenes podemos escribir bucles y condiciones.", renglones("cmd: incorpora un lenguaje")], ["Pero el intérprete es el programa que las lee, igual que nos pasa con Python.", renglones("lenguaje: Python", "intérprete: programa que lo ejecuta")]], "El intérprete es el programa; el lenguaje, lo que ese programa entiende."],
    ["¿De quién es, si no es del S.O.?", [["Lo tratamos como una aplicación más, hecha para proteger.", renglones("antivirus: aplicación")]], "De su fabricante, aunque a veces sea el mismo que hace el S.O."],
  ]),
  ejercicio(3, "recursos-nucleos", [
    ["¿Qué es un recurso?", [["Llamamos recurso a lo que los programas se tienen que repartir.", renglones("CPU; RAM; disco; aparatos")]], "Cualquier parte de la máquina que un programa necesita."],
    ["¿Para qué quiero más núcleos?", [["Con cuatro núcleos hacemos avanzar cuatro procesos a la vez.", renglones("1 núcleo: 1", "4 núcleos: 4")], ["Con más núcleos damos la vuelta a todos en menos tiempo.", renglones("esperan menos")]], "Para ir más rápido, no para poder abrir más."],
    ["¿Qué hace entonces el driver del disco?", [["Con él leemos y escribimos bloques, que son trozos de tamaño fijo.", renglones("driver: lee el bloque 520")], ["El S.O. es el que sabe de qué fichero son. Se lo preguntamos a él.", renglones("S.O.: 520 es de notas.txt")]], "Maneja el aparato, sin saber nada de carpetas."],
    ["¿Y si Luis me da permiso?", [["Entonces añadimos ese permiso a la carpeta.", renglones("carpeta de Luis: Ana, sí")]], "Con permiso, sí se podría."],
  ]),
  ejercicio(4, "una-cpu", [
    ["¿Cuántas veces cambia de proceso?", [["Suponemos turnos de 10 ms.", r`q = 10\ \text{ms}`], ["En un segundo hacemos 100 turnos.", r`\dfrac{1000}{10} = 100`]], "Unas cien por segundo: a simple vista no se nota."],
    ["¿Qué quiere decir desatendida?", [["Dejamos las órdenes escritas en un fichero.", renglones("cada noche: copiar todo")], ["Programamos la hora y no necesitamos estar delante.", renglones("3:00: se ejecuta")]], "Que se hace sola, sin nadie que vaya pulsando."],
    ["¿Un espía bueno no es una contradicción?", [["Miramos lo que hace: recoger datos y enviarlos.", renglones("páginas visitadas; programas")], ["Y luego miramos para qué los quiere.", renglones("mejorar el programa; publicidad")]], "Se llama espía por lo que hace, no por su intención."],
    ["¿No hay ningún límite?", [["Sumamos la RAM y la parte del disco reservada.", renglones("RAM: 8 GB", "disco: 16 GB")], ["Cuando llenamos las dos, ya no cabe nada más.", renglones("total: 24 GB")]], "Sí, pero está mucho más lejos que el de la RAM."],
  ]),
  ejercicio(5, "ventajas-comandos", [
    ["¿Y si no gasta en ventanas, no va antes?", [["El programa gráfico dibuja sus ventanas igual, lo abramos como lo abramos.", renglones("abrir con cmd: mismo programa")]], "Solo cambia cómo se abre."],
    ["¿Qué significa el asterisco?", [["Lo leemos como «cualquier nombre».", renglones("*.txt: a.txt; b.txt; notas.txt")], ["Lo que escribimos detrás sí tiene que coincidir.", renglones("foto.jpg: no")]], "Vale por cualquier texto."],
    ["¿Por qué importa si el ordenador es potente?", [["En un servidor preferimos dejar la CPU y la RAM para el trabajo.", renglones("servidor: sin ventanas")]], "Muchos servidores ni siquiera tienen interfaz gráfica."],
    ["¿Es como programar en Python?", [["Escribimos órdenes, y también condiciones y bucles.", renglones("para cada .txt: copiar")], ["Para hacer cálculos nos resulta más cómodo Python.", renglones("media de una lista: Python")]], "La idea es la misma, pensada para manejar ficheros y programas."],
    ["¿Qué es ser intuitivo?", [["Que podemos usarlo sin haberlo estudiado.", renglones("icono de papelera: borrar")], ["Con un comando necesitamos saber su nombre.", renglones("del nota.txt")]], "Una pantalla con solo texto no da pistas."],
  ]),
  ejercicio(6, "funciones", [
    ["¿Qué es gestionar un proceso?", [["Lo creamos, le damos turnos de CPU y lo cerramos al acabar.", renglones("crear; turnos; cerrar")]], "Llevar la cuenta de todos y repartir la CPU."],
    ["¿Aquí entra la memoria virtual?", [["Sí: con ella decidimos qué páginas dejamos en la RAM.", renglones("RAM: lo que se usa", "disco: el resto")]], "Sí, es parte de la gestión de la memoria."],
    ["¿Por qué no se junta con la memoria?", [["Distinguimos dos memorias por lo que duran.", renglones("RAM: mientras se usa", "disco: permanente")]], "Son dos trabajos distintos: uno es temporal y el otro, no."],
    ["¿El disco no es también un periférico?", [["Como aparato, lo manejamos con su driver.", renglones("función 4")], ["Lo que hay dentro lo organizamos en carpetas.", renglones("función 3")]], "Sí: el S.O. se ocupa de él por los dos lados."],
  ]),
  ejercicio(7, "definiciones", [
    ["¿Programa y proceso no son lo mismo?", [["El programa lo tenemos guardado aunque nadie lo use.", renglones("navegador: en el disco")], ["Si lo abrimos dos veces, tenemos dos procesos.", renglones("navegador (1)", "navegador (2)")]], "Uno está parado y el otro, en marcha."],
    ["¿Vale decir que es una pieza?", [["No: lo descargamos y lo instalamos, como cualquier programa.", renglones("driver: programa")], ["A la pieza la llamamos controlador.", renglones("controlador: hardware")]], "No: eso sería el controlador."],
    ["¿Por qué depende del S.O.?", [["Cada sistema nos pide las cosas de una manera.", renglones("Windows: imprimir así", "Linux: imprimir de otra forma")]], "Porque tiene que entenderse con los dos: el aparato y el sistema."],
  ]),
  ejercicio(8, "planificacion", [
    ["¿Por qué es escaso el tiempo de CPU?", [["Contamos cuántos procesos lo quieren.", renglones("procesos: 200", "núcleos: 8")]], "Lo piden muchos y solo unos pocos pueden usarlo a la vez."],
    ["¿Un programa no puede negarse a salir?", [["Usamos un reloj que avisa al S.O. cuando se acaba el turno.", renglones("fin del quantum: aviso")], ["En ese momento recuperamos la CPU.", renglones("siguiente proceso")]], "No: el S.O. se la quita, esté haciendo lo que esté haciendo."],
    ["¿Todos los turnos son iguales?", [["En el reparto más sencillo, los hacemos iguales.", renglones("A, B, C, A, B, C")], ["En uno real damos preferencia a los más urgentes.", renglones("sonido antes que una copia")]], "En los ejercicios, sí; en un sistema real también hay prioridades."],
  ]),
  ejercicio(9, "mono-multitarea", [
    ["¿Un ordenador de casa es monousuario?", [["Podemos crear varias cuentas, así que el sistema es multiusuario.", renglones("Windows: varias cuentas")]], "El sistema es multiusuario, aunque lo use una persona cada vez."],
    ["¿Con una sola CPU también vale?", [["Sí: hacemos que los procesos se turnen.", renglones("música, editor, música, editor")]], "Sí, multitarea no pide varias CPU."],
    ["¿Hace falta el ejemplo?", [["El enunciado nos pide justificar.", renglones("sí, porque…")], ["Con un ejemplo demostramos que puede ocurrir.", renglones("una persona; tres programas")]], "Es la manera más corta de justificarlo."],
  ]),
  ejercicio(10, "tipo-para-cada", [
    ["¿No valdría uno de tiempo real, que es mejor?", [["No es mejor: con él damos prioridad a los plazos, no a la persona.", renglones("tiempo real: procesos primero")], ["En una oficina queremos comodidad.", renglones("propósito general: usuario primero")]], "Es para otra cosa."],
    ["¿Puede ser las dos cosas a la vez?", [["Con «empotrado» decimos dónde está.", renglones("dentro de una máquina")], ["Con «tiempo real» decimos cómo responde.", renglones("dentro de un plazo")]], "Sí, y es muy frecuente."],
    ["¿Un lavavajillas tiene sistema operativo?", [["En los más sencillos ponemos un único programa.", renglones("un programa: sin S.O.")], ["En uno con pantalla y WiFi ya necesitamos un sistema pequeño.", renglones("varias tareas: empotrado")]], "Los modernos, muchas veces sí."],
  ]),
  ejercicio(11, "tres-procesos", [
    ["¿Qué son los ms?", [["Son milisegundos: dividimos un segundo en mil partes.", r`1\ \text{s} = 1000\ \text{ms}`]], "Milésimas de segundo."],
    ["¿Por qué va C detrás de A en la segunda vuelta?", [["Empezamos otra vez por A.", r`\text{A},\ \text{B},\ \text{C},\ \text{A}`], ["Le tocaría a B, pero ya no necesita nada y lo saltamos.", r`\text{A},\ \text{B},\ \text{C},\ \text{A},\ \text{C}`]], "Porque B ya ha terminado."],
    ["¿No acaba C a los 40 ms, que es lo que necesita?", [["Contamos también los turnos de los demás.", renglones("20 + 20 + 20 + 20 + 20")], ["Su segundo turno lo encontramos en el quinto lugar.", r`5 \cdot 20 = 100\ \text{ms}`]], "No: entre sus dos turnos ha esperado."],
    ["¿Cómo compruebo la espera?", [["Contamos los turnos ajenos antes de que acabe C.", renglones("A, B, A: 3 turnos")], ["Los pasamos a tiempo.", r`3 \cdot 20 = 60\ \text{ms}`]], "Contando los turnos de los otros: sale lo mismo."],
  ]),
  ejercicio(12, "turno-a-medias", [
    ["¿Por qué no se redondea a 2?", [["Con dos turnos le daríamos solo 20 ms.", r`2 \cdot 10 = 20`], ["Nos faltarían 5 ms de trabajo.", r`25 - 20 = 5`]], "Con 2 no terminaría."],
    ["¿Tiene que soltar A la CPU si está solo?", [["Al acabar su turno, miramos si hay otro esperando.", renglones("esperando: nadie")], ["Como no lo hay, le damos otro turno.", renglones("A sigue")]], "No espera nada: vuelve a tocarle a él."],
    ["¿Cuánto ha esperado B?", [["Le restamos lo que ha estado en la CPU.", r`20 - 10 = 10\ \text{ms}`]], "10 ms: el primer turno de A."],
    ["¿No son 40 ms, por ser cuatro turnos?", [["Con turnos completos nos saldrían 40.", r`4 \cdot 10 = 40`], ["El último lo cortamos en cuanto A termina.", r`40 - 5 = 35`]], "No: la CPU no se queda parada hasta el final del turno."],
  ]),
  ejercicio(13, "cuatro-nucleos", [
    ["¿Un proceso puede usar dos núcleos?", [["Algunos programas los dividimos en partes que avanzan a la vez.", renglones("vídeo: varios núcleos")], ["En este enunciado los repartimos sin más.", r`120 : 4`]], "Puede, pero aquí se supone que no."],
    ["¿No sería la vuelta de 120 turnos?", [["Con un solo núcleo, sí la haríamos tan larga.", r`120 \cdot 10 = 1200\ \text{ms}`], ["Con cuatro núcleos la dividimos entre cuatro.", r`\dfrac{1200}{4} = 300\ \text{ms}`]], "Sería así con un núcleo."],
    ["¿Con 300 ms no se notaría a saltos?", [["Aquí hemos supuesto que los 120 trabajan sin parar.", renglones("120 ocupados")], ["En la realidad, casi todos los tenemos esperando una tecla o un dato.", renglones("ocupados: unos pocos")]], "Sí, pero en un ordenador normal muy pocos piden CPU a la vez."],
  ]),
  ejercicio(14, "paginas-50", [
    ["¿Se puede elegir el tamaño de página?", [["No lo elegimos nosotros: depende de la CPU y del S.O.", renglones("lo más común: 4 KB")]], "En los problemas lo da el enunciado."],
    ["¿Media página no ocupa la mitad?", [["Las páginas las cargamos enteras.", renglones("página: 4 KB, siempre")], ["En la última solo aprovechamos una parte.", renglones("2 KB usados; 2 KB vacíos")]], "Ocupa una entera, aunque vaya medio vacía."],
    ["¿Ese hueco lo puede usar otro programa?", [["Cada página la damos a un solo programa.", renglones("página 13: de A")]], "No: se pierde hasta que el programa acaba."],
  ]),
  ejercicio(15, "paginas-disco", [
    ["¿Por qué 1024 y no 1000?", [["En la memoria contamos con potencias de 2.", r`2^{10} = 1024`]], "Porque la memoria se mide así desde el Tema 1."],
    ["¿No hay que redondear cada programa?", [["Miramos si la división sale exacta.", r`300 \cdot 256 = 76\,800`], ["Como es exacta en los tres, podemos sumar antes.", r`1000 \cdot 256 = 256\,000`]], "Aquí no hace falta, porque sale justo."],
    ["¿La RAM libre no es toda la RAM?", [["Una parte la tenemos ocupada con el núcleo.", renglones("RAM: núcleo + libre")]], "No: el propio S.O. ocupa sitio."],
    ["¿Se puede hacer directamente en MB?", [["Restamos los tamaños.", r`1000 - 600 = 400\ \text{MB}`], ["Pasamos el resultado a páginas.", r`400 \cdot 256 = 102\,400`]], "Sí, y sirve para comprobarlo."],
  ]),
  ejercicio(16, "que-pagina-sale", [
    ["¿La primera vez también cuenta?", [["Al principio lo tenemos todo en el disco.", renglones("RAM: vacía")], ["Así que cada página nueva la traemos de ahí.", renglones("A0; A1; B0: 3")]], "Sí: hay que traerla igual."],
    ["¿Para qué está A1 si no cambia nada?", [["Al usarla, la ponemos como la más reciente.", renglones("de más antigua a más nueva:", "  A0, B0, A1")]], "Cambia cuál es la más antigua, y eso decide la siguiente salida."],
    ["¿Qué pasa con A0 al salir?", [["La devolvemos al disco.", renglones("A0: en el disco")], ["Si había cambiado, guardamos también los cambios.", renglones("A0 modificada: se escribe")]], "No se pierde: vuelve al disco."],
    ["¿No era A1 más antigua que B0?", [["Miramos la última vez que usamos cada una.", renglones("B0: la tercera", "A1: la cuarta")]], "Entró antes, pero se ha usado después."],
  ]),
  ejercicio(17, "nombre-completo", [
    ["¿Por qué lleva una barra detrás de C:?", [["Con la letra y los dos puntos señalamos el disco.", renglones("C:")], ["Con la barra decimos que es su raíz.", renglones("C:\\")]], "La barra indica la carpeta raíz."],
    ["¿La ruta incluye el fichero?", [["En la ruta escribimos las carpetas.", renglones("C:\\Curso\\Fisica\\Practicas\\")], ["Con el fichero ya tenemos el nombre completo.", renglones("…\\datos.csv")]], "Con el fichero se llama nombre completo; mucha gente llama ruta a las dos cosas."],
    ["¿Se puede quitar el .csv?", [["Es parte del nombre: con ella sabemos qué tipo de fichero es.", renglones("datos.csv; datos.txt: distintos")]], "No, aunque Windows a veces la esconda."],
  ]),
  ejercicio(18, "tres-relativas", [
    ["¿Hay que poner .\\ delante?", [["Con el punto nombramos la carpeta actual.", renglones(".\\P1\\datos.csv")], ["Si no ponemos nada, ya se entiende.", renglones("P1\\datos.csv")]], "Las dos valen; lo normal es no ponerlo."],
    ["¿Por qué no escribo Fisica?", [["Al subir desde Practicas, ya estamos en Fisica.", renglones("..: C:\\Curso\\Fisica")], ["Solo nos falta el fichero.", renglones("..\\notas.txt")]], "Porque «..» ya te deja en ella."],
    ["¿Cómo sé cuántas veces subir?", [["Comparamos las dos rutas absolutas.", renglones("en común: C:\\Curso")], ["Contamos las carpetas que nos sobran de la nuestra.", renglones("Fisica; Practicas: 2")]], "Una por cada carpeta tuya que no está en la otra ruta."],
  ]),
  ejercicio(19, "donde-acabas", [
    ["¿Dónde está la letra del disco?", [["En Linux no usamos letras.", renglones("raíz: /")], ["Todos los discos los colgamos de la misma raíz.", renglones("/home; /media/usb")]], "No hay: la raíz es una sola, «/»."],
    ["¿Es ruta relativa o absoluta?", [["Miramos cómo empieza.", renglones("/home: absoluta", "../fotos: relativa")]], "Relativa: no empieza por la raíz."],
    ["¿Tiene sentido subir al final?", [["Llegamos al mismo sitio sin las dos últimas partes.", renglones("cd ../fotos")]], "Vale, pero sobra: es solo para practicar."],
  ]),
  ejercicio(20, "cinco-ordenes", [
    ["¿Qué pasaría sin el cd?", [["Buscaríamos los .txt en C:\\Datos.", renglones("C:\\Datos: Informes, Copia")], ["Ahí no encontramos ninguno.", renglones("ficheros copiados: 0")]], "No se copiaría nada."],
    ["¿Por qué ..\\Copia y no Copia?", [["Estamos dentro de Informes, y Copia no está ahí.", renglones("Informes\\Copia: no existe")], ["Primero subimos a Datos.", renglones("..\\Copia: C:\\Datos\\Copia")]], "Porque Copia está al lado de Informes, no dentro."],
    ["¿No se borra también el de Informes?", [["La orden la aplicamos en la carpeta actual.", renglones("actual: Copia")], ["El original lo tenemos en otra.", renglones("Informes\\a.txt: sigue")]], "No: son dos ficheros distintos."],
    ["¿Y si quiero moverlos en vez de copiarlos?", [["Usamos otra orden, que los quita del origen.", renglones("move *.txt ..\\Copia")]], "Con move no quedarían en Informes."],
  ]),
  ejercicio(21, "sin-arranque", [
    ["¿Cómo sé que el mensaje es del firmware?", [["Miramos qué programas podían estar en marcha.", renglones("gestor: aún no", "S.O.: aún no")]], "Porque todavía no se ha cargado ningún otro."],
    ["¿Puede estar estropeado el núcleo?", [["Para llegar al núcleo necesitamos antes el gestor.", renglones("firmware; gestor; núcleo")], ["Si fallara el núcleo, veríamos un mensaje del gestor.", renglones("gestor: no encuentra el núcleo")]], "No se sabe: no se ha llegado hasta ahí."],
    ["¿Se han perdido mis ficheros?", [["Si solo falla el gestor, los seguimos teniendo en el disco.", renglones("gestor: se repara")], ["Si el disco está averiado, necesitamos una copia.", renglones("copia de seguridad")]], "No necesariamente."],
  ]),
  ejercicio(22, "portatil-ssd", [
    ["¿Qué es desfragmentar?", [["En un disco duro juntamos los trozos de cada fichero.", renglones("antes: a1 b1 a2 b2", "después: a1 a2 b1 b2")], ["Así evitamos que el brazo vaya de un lado a otro.", renglones("SSD: no hay brazo")]], "Juntar los trozos: solo ayuda si hay piezas que se mueven."],
    ["¿No detecta nada si es viejo?", [["Reconocemos los virus que ya estaban en su lista.", renglones("lista de hace un año")], ["Los posteriores no los tenemos ahí.", renglones("virus nuevo: pasa")]], "Solo los antiguos."],
    ["¿Dos copias en el mismo disco no valen?", [["Nos sirven si borramos una por error.", renglones("borrado: queda la otra")], ["Si se rompe el disco, perdemos las dos.", renglones("avería: ninguna")]], "Para una avería, un robo o un virus, no."],
    ["¿Una actualización no puede dar problemas?", [["Alguna vez sí, y entonces la quitamos.", renglones("actualización: se puede deshacer")], ["No actualizar nos deja abiertos fallos que ya conoce todo el mundo.", renglones("fallo conocido: riesgo")]], "A veces, pero no actualizar es peor."],
  ]),
];

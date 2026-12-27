"use client";

import { renglones } from "../../uni-inf/tema6";
import { ExerciseNotebook, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Fundamentos de Informática; Tema 6 Sistemas operativos: ejercicios agrupados por tipo de pregunta de
 * examen. Los que llevan `source` son de exámenes reales, sin decir de dónde. Dudas en `src/lib/tutor/dudas/uni-inf6.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const VF = "Verdadero o falso";
const CORTAS = "Preguntas cortas";
const TURNOS = "Procesos y turnos de CPU";
const MEMORIA = "Memoria virtual";
const RUTAS = "Rutas y comandos";
const CUIDADO = "Arranque y mantenimiento";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Verdadero o falso ───────────────────────────────────────────────────
  {
    title: "Usuarios, antivirus y cortafuegos",
    level: "basico",
    lesson: 4,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) los sistemas operativos monousuario ya no existen; b) los sistemas multiusuario garantizan que los usuarios no interfieren entre sí y que su información es privada; c) los antivirus no forman parte del sistema operativo propiamente dicho, aunque algunos los incorporen; d) lo mismo ocurre con los cortafuegos; e) un sistema monousuario solo puede tener un proceso en ejecución.",
    steps: [
      s(renglones("monousuario: siguen en uso"), "a) Falsa: hay muchos aparatos en los que solo trabaja una persona cada vez."),
      s(renglones("multiusuario: sin interferencias", "datos privados"), "b) Verdadera: son las dos cosas que ofrece."),
      s(renglones("antivirus: programa aparte"), "c) Verdadera: que venga instalado no lo convierte en parte del S.O."),
      s(renglones("cortafuegos: programa aparte"), "d) Verdadera, por la misma razón."),
      s(renglones("un usuario; muchos procesos"), "e) Falsa: el número de usuarios no limita el de procesos."),
    ],
    answer: "a) F; b) V; c) V; d) V; e) F",
  },
  {
    title: "Arranque, entorno seguro y empotrados",
    level: "basico",
    lesson: 2,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) el gestor de arranque (bootloader) se ocupa de la carga del firmware; b) el sistema operativo ofrece un entorno seguro para la ejecución de los procesos; c) los sistemas operativos empotrados se utilizan para sistemas de propósito general; d) teniendo instalado un cortafuegos ya no hace falta un antivirus.",
    steps: [
      s(renglones("firmware: carga el gestor", "gestor: carga el núcleo"), "a) Falsa: el firmware es el primero, y la frase lo cuenta al revés."),
      s(renglones("procesos aislados", "hardware controlado"), "b) Verdadera: ningún proceso interfiere en otro ni usa el hardware por su cuenta."),
      s(renglones("empotrado: una tarea concreta"), "c) Falsa: va dentro de una máquina, como una lavadora."),
      s(renglones("cortafuegos: conexiones", "antivirus: ficheros"), "d) Falsa: cada uno cubre un riesgo distinto."),
    ],
    answer: "a) F; b) V; c) F; d) F",
  },
  {
    title: "Firmware, CPU e intérprete",
    level: "medio",
    lesson: 8,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) el sistema operativo es parte del firmware; b) una de las funciones de todo sistema operativo es asignar el tiempo de CPU a cada proceso; c) el intérprete de comandos propio de un sistema operativo es realmente un lenguaje de programación; d) un antivirus es un programa del sistema operativo.",
    steps: [
      s(renglones("firmware: en la placa base", "S.O.: en el disco"), "a) Falsa: son dos programas distintos."),
      s(renglones("planificación de la CPU"), "b) Verdadera: es la gestión de procesos, la primera de las cuatro funciones."),
      s(renglones("intérprete: programa", "incorpora un lenguaje"), "c) Falsa: es un programa que lee órdenes y las ejecuta. El lenguaje es lo que incorpora."),
      s(renglones("antivirus: programa aparte"), "d) Falsa: no forma parte del S.O. propiamente dicho."),
    ],
    answer: "a) F; b) V; c) F; d) F",
  },
  {
    title: "Recursos, núcleos y ficheros",
    level: "basico",
    lesson: 3,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) el sistema operativo es el encargado de administrar los recursos del ordenador; b) el número de programas que se pueden ejecutar está limitado por el número de núcleos; c) la administración de los ficheros la realiza el driver del dispositivo de almacenamiento; d) en un sistema multiusuario, un proceso de un usuario no administrador no puede borrar los datos de otro.",
    steps: [
      s(renglones("CPU; memoria; ficheros; periféricos"), "a) Verdadera: es la frase que resume todo el tema."),
      s(renglones("núcleos: cuántos a la vez", "turnos: todos los demás"), "b) Falsa: la CPU se reparte, y hay muchos más procesos que núcleos."),
      s(renglones("S.O.: carpetas y ficheros", "driver: manejar el aparato"), "c) Falsa: es una función del S.O."),
      s(renglones("datos ajenos, sin permiso: error"), "d) Verdadera: el S.O. lo impide."),
    ],
    answer: "a) V; b) F; c) F; d) V",
  },
  {
    title: "Una sola CPU y la memoria llena",
    level: "basico",
    lesson: 5,
    kind: VF,
    source: EXAMEN,
    statement: "Verdadero o falso: a) no se puede tener un sistema operativo multitarea con una sola CPU; b) el intérprete de comandos permite realizar operaciones masivas desatendidas; c) existen programas espía que no son malintencionados; d) cuando la memoria primaria se llena, no se pueden ejecutar nuevos programas.",
    steps: [
      s(renglones("una CPU, por turnos"), "a) Falsa: los procesos se alternan tan deprisa que parecen simultáneos."),
      s(renglones("una orden: muchos ficheros"), "b) Verdadera: y puede ejecutarse sin nadie delante."),
      s(renglones("envían datos de uso"), "c) Verdadera: algunos programas legales recogen datos para mejorar o para enseñar publicidad."),
      s(renglones("memoria virtual: RAM + disco"), "d) Falsa: las páginas que no se usan pasan al disco. Va más lento, pero funciona."),
    ],
    answer: "a) F; b) V; c) V; d) F",
  },
  {
    title: "Ventajas de los intérpretes de comandos",
    level: "basico",
    lesson: 8,
    kind: VF,
    source: EXAMEN,
    statement: "Di cuáles son ventajas de los intérpretes de comandos: a) permiten ejecutar programas gráficos con mayor rapidez; b) permiten realizar operaciones masivas y desatendidas; c) consumen muy pocos recursos; d) suelen incorporar un lenguaje de programación; e) son muy intuitivos.",
    steps: [
      s(renglones("el programa va igual de rápido"), "a) No: el intérprete solo lo pone en marcha."),
      s(renglones("copy *.txt ..\\Copia"), "b) Sí: una orden vale para dos ficheros o para dos mil."),
      s(renglones("solo texto"), "c) Sí: no hay ventanas ni imágenes que dibujar."),
      s(renglones("órdenes; condiciones; bucles"), "d) Sí: con él se crean órdenes nuevas."),
      s(renglones("intuitivas: las ventanas"), "e) No: hay que conocer los comandos."),
    ],
    answer: "Son ventajas b), c) y d)",
  },
  // ── Preguntas cortas ────────────────────────────────────────────────────
  {
    title: "Las funciones del sistema operativo",
    level: "basico",
    lesson: 1,
    kind: CORTAS,
    source: EXAMEN,
    statement: "Indica las funciones del sistema operativo desde el punto de vista del hardware.",
    steps: [
      s(renglones("1) procesos y CPU"), "Decide qué proceso usa la CPU en cada momento."),
      s(renglones("2) memoria principal"), "Decide qué parte de la RAM usa cada proceso y qué espera en el disco."),
      s(renglones("3) sistema de ficheros"), "Organiza la información del disco en carpetas y ficheros."),
      s(renglones("4) dispositivos periféricos"), "Se comunica con los aparatos por medio de sus drivers."),
    ],
    answer: "Gestionar los procesos y la CPU, la memoria principal, los ficheros y los periféricos",
  },
  {
    title: "Define proceso y driver",
    level: "basico",
    lesson: 7,
    kind: CORTAS,
    source: EXAMEN,
    statement: "Define brevemente: a) proceso; b) driver.",
    steps: [
      s(renglones("proceso: programa en ejecución"), "a) Añadimos «en un instante dado», porque el mismo programa puede estar en marcha varias veces."),
      s(renglones("driver: conjunto de funciones", "  para configurar un aparato", "  e intercambiar datos con él"), "b) Escribimos qué es y para qué sirve."),
      s(renglones("propio del aparato y del S.O."), "b) Completamos con de qué depende. Lo proporciona el fabricante."),
    ],
    answer: "Proceso: programa en ejecución; driver: funciones con las que el S.O. maneja un aparato",
  },
  {
    title: "Qué es la planificación de la CPU",
    level: "basico",
    lesson: 3,
    kind: CORTAS,
    source: EXAMEN,
    statement: "Explica qué se conoce como planificación de la CPU.",
    steps: [
      s(renglones("muchos procesos; pocas CPU"), "Empezamos por el problema: el tiempo de CPU es un recurso escaso."),
      s(renglones("el S.O. decide a quién le toca"), "Decimos quién lo administra: el sistema operativo."),
      s(renglones("quantum: tiempo de cada turno"), "Explicamos cómo: cada proceso usa la CPU un tiempo muy corto y le deja el sitio al siguiente."),
    ],
    answer: "La forma en que el S.O. reparte el tiempo de CPU entre los procesos",
  },
  {
    title: "¿Un monousuario puede ser multitarea?",
    level: "basico",
    lesson: 3,
    kind: CORTAS,
    source: EXAMEN,
    statement: "¿Puede un sistema operativo monousuario ser multitarea? Justifica la respuesta.",
    steps: [
      s(renglones("monousuario: una persona"), "Escribimos qué dice la primera palabra: cuántos usuarios."),
      s(renglones("multitarea: varios procesos"), "Escribimos qué dice la segunda: cuántos procesos."),
      s(renglones("Ana: música; editor; correo"), "Ponemos un ejemplo en el que se cumplen las dos."),
    ],
    answer: "Sí: el número de procesos no depende del número de usuarios",
  },
  {
    title: "Un sistema para cada máquina",
    level: "basico",
    lesson: 1,
    kind: CORTAS,
    statement: "Elige el tipo de sistema operativo (propósito general, empotrado o de tiempo real) para: a) el ordenador de una oficina; b) el control de los frenos de un tren; c) un lavavajillas.",
    steps: [
      s(renglones("oficina: muchos programas distintos"), "a) Hace falta uno de propósito general."),
      s(renglones("frenos: contestar siempre a tiempo"), "b) Un retraso sería un accidente: de tiempo real. También va empotrado en el tren."),
      s(renglones("lavavajillas: una sola tarea"), "c) Uno empotrado, pequeño. Si tarda medio segundo más, no pasa nada."),
    ],
    answer: "a) Propósito general; b) tiempo real; c) empotrado",
  },
  // ── Procesos y turnos ───────────────────────────────────────────────────
  {
    title: "Tres procesos y un quantum de 20 ms",
    level: "medio",
    lesson: 3,
    kind: TURNOS,
    statement: "Tres procesos llegan a la vez a una CPU con un quantum de 20 ms. A necesita 60 ms de CPU; B, 20 ms, y C, 40 ms. Se atienden en el orden A, B, C. ¿Cuándo acaba cada uno y cuánto ha esperado?",
    steps: [
      s(r`\dfrac{60}{20} = 3, \quad \dfrac{20}{20} = 1, \quad \dfrac{40}{20} = 2`, "Calculamos los turnos de A, de B y de C."),
      s(r`\text{A},\ \text{B},\ \text{C},\ \text{A},\ \text{C},\ \text{A}`, "Repartimos los turnos por orden. B ya ha acabado en la segunda vuelta, así que se salta."),
      s(renglones("B: 2 turnos, 40 ms", "C: 5 turnos, 100 ms", "A: 6 turnos, 120 ms"), "Contamos los turnos hasta el último de cada proceso. Cada uno dura 20 ms."),
      s(renglones("A: 120 - 60 = 60 ms", "B: 40 - 20 = 20 ms", "C: 100 - 40 = 60 ms"), "Restamos el tiempo de CPU: el resto lo han pasado esperando."),
    ],
    answer: "Acaban a los 120, 40 y 100 ms; esperan 60, 20 y 60 ms",
  },
  {
    title: "El último turno, a medias",
    level: "medio",
    lesson: 3,
    kind: TURNOS,
    statement: "Con un quantum de 10 ms, A necesita 25 ms de CPU y B, 10 ms. Llegan a la vez y empieza A. ¿Cuándo acaba cada uno?",
    steps: [
      s(r`\dfrac{25}{10} = 2{,}5 \;\Rightarrow\; 3 \text{ turnos}`, "Calculamos los turnos de A y redondeamos hacia arriba. B necesita uno."),
      s(renglones("A: 10 ms", "B: 10 ms, acaba", "A: 10 ms", "A: 5 ms, acaba"), "Repartimos. B termina en su único turno, y A se queda con la CPU."),
      s(r`t_{\text{B}} = 10 + 10 = 20\ \text{ms}`, "Sumamos hasta el turno de B."),
      s(r`t_{\text{A}} = 10 + 10 + 10 + 5 = 35\ \text{ms}`, "Sumamos todos. El último turno de A dura solo lo que le faltaba."),
    ],
    answer: "B acaba a los 20 ms y A, a los 35 ms",
  },
  {
    title: "120 procesos y 4 núcleos",
    level: "reto",
    lesson: 3,
    kind: TURNOS,
    statement: "Un ordenador tiene 4 núcleos y 120 procesos que necesitan CPU todo el tiempo. El quantum es de 10 ms y los procesos se reparten por igual entre los núcleos. ¿Cada cuánto le toca a cada proceso? ¿Qué parte del tiempo está en la CPU?",
    steps: [
      s(r`\dfrac{120}{4} = 30`, "Repartimos los procesos: a cada núcleo le tocan 30."),
      s(r`30 \cdot 10 = 300\ \text{ms}`, "Calculamos lo que dura una vuelta completa: 30 turnos de 10 ms."),
      s(r`\dfrac{10}{300} = \dfrac{1}{30}`, "Comparamos su turno con la vuelta: en la CPU está una de cada 30 partes."),
    ],
    answer: "Cada 300 ms; está en la CPU 1/30 del tiempo",
  },
  // ── Memoria virtual ─────────────────────────────────────────────────────
  {
    title: "Las páginas de un programa de 50 KB",
    level: "basico",
    lesson: 5,
    kind: MEMORIA,
    statement: "Un programa ocupa 50 KB y las páginas son de 4 KB. ¿Cuántas páginas necesita? ¿Cuánto queda sin usar en la última?",
    steps: [
      s(r`\dfrac{50}{4} = 12{,}5`, "Dividimos el tamaño del programa entre el de una página."),
      s(r`12{,}5 \;\Rightarrow\; 13 \text{ páginas}`, "Redondeamos hacia arriba: el trozo que sobra también necesita su página."),
      s(r`13 \cdot 4 - 50 = 2\ \text{KB}`, "Restamos lo que ocupa el programa de lo que ocupan las 13 páginas."),
    ],
    answer: "13 páginas; en la última sobran 2 KB",
  },
  {
    title: "¿Cuántas páginas esperan en el disco?",
    level: "medio",
    lesson: 5,
    kind: MEMORIA,
    statement: "Hay tres programas abiertos, de 300, 500 y 200 MB. La RAM libre es de 600 MB y las páginas son de 4 KB. ¿Cuántas páginas caben en la RAM y cuántas esperan en el disco?",
    steps: [
      s(r`\dfrac{1024}{4} = 256`, "Calculamos cuántas páginas hay en 1 MB, que son 1024 KB."),
      s(r`(300 + 500 + 200) \cdot 256 = 256\,000`, "Sumamos los tres programas y pasamos a páginas."),
      s(r`600 \cdot 256 = 153\,600`, "Hacemos lo mismo con la RAM libre."),
      s(r`256\,000 - 153\,600 = 102\,400`, "Las que no caben esperan en el disco. Son 400 MB."),
    ],
    answer: "153 600 en la RAM y 102 400 en el disco",
  },
  {
    title: "¿Qué página sale de la RAM?",
    level: "reto",
    lesson: 5,
    kind: MEMORIA,
    statement: "En la RAM caben 3 páginas y al principio está vacía. Se usan, en este orden, las páginas A0, A1, B0, A1, C0 y A0. Cuando no hay sitio, sale la que lleva más tiempo sin usarse. ¿Cuántas veces hay que traer una página del disco?",
    steps: [
      s(renglones("A0; A1; B0: del disco", "RAM: A0, A1, B0"), "Traemos las tres primeras, porque la RAM está vacía. Van 3."),
      s(renglones("A1: ya está en la RAM"), "No hay que traer nada."),
      s(renglones("C0: del disco; sale A0", "RAM: A1, B0, C0"), "Hace falta sitio. La que lleva más tiempo sin usarse es A0. Van 4."),
      s(renglones("A0: del disco; sale B0", "RAM: A1, C0, A0"), "Vuelve a hacer falta A0. Ahora la más antigua es B0, porque A1 se usó después. Van 5."),
    ],
    answer: "5 veces",
  },
  // ── Rutas y comandos ────────────────────────────────────────────────────
  {
    title: "El nombre completo de un fichero",
    level: "basico",
    lesson: 6,
    kind: RUTAS,
    statement: "En el disco C: hay una carpeta Curso. Dentro está Fisica, y dentro de ella, Practicas, que contiene el fichero datos.csv. Escribe la ruta absoluta y el nombre completo del fichero en Windows.",
    steps: [
      s(renglones("C:\\"), "Empezamos por la raíz del disco."),
      s(renglones("C:\\Curso\\Fisica\\Practicas\\"), "Añadimos las carpetas en el orden en que se abren. Es la ruta absoluta."),
      s(renglones("C:\\Curso\\Fisica\\Practicas\\datos.csv"), "Escribimos detrás el nombre del fichero, con su extensión."),
    ],
    answer: "C:\\Curso\\Fisica\\Practicas\\datos.csv",
  },
  {
    title: "Tres rutas relativas",
    level: "medio",
    lesson: 6,
    kind: RUTAS,
    statement: "Estás en C:\\Curso\\Fisica\\Practicas. Escribe la ruta relativa de: a) C:\\Curso\\Fisica\\Practicas\\P1\\datos.csv; b) C:\\Curso\\Fisica\\notas.txt; c) C:\\Curso\\Dibujo\\plano.pdf.",
    steps: [
      s(renglones("P1\\datos.csv"), "a) El fichero está más abajo: escribimos solo lo que falta por bajar."),
      s(renglones("..\\notas.txt"), "b) Está en la carpeta de encima: subimos una vez."),
      s(renglones("..\\..\\Dibujo\\plano.pdf"), "c) Subimos a Fisica y a Curso, y desde ahí bajamos a Dibujo."),
    ],
    answer: "a) P1\\datos.csv; b) ..\\notas.txt; c) ..\\..\\Dibujo\\plano.pdf",
  },
  {
    title: "¿En qué carpeta acabas?",
    level: "medio",
    lesson: 6,
    kind: RUTAS,
    statement: "En un ordenador con Linux estás en /home/ana/docs y escribes: cd ../fotos/verano/.. ¿En qué carpeta acabas? Todas las carpetas existen.",
    steps: [
      s(renglones("..: /home/ana"), "Seguimos la ruta trozo a trozo. Con «..» subimos de docs a ana."),
      s(renglones("fotos: /home/ana/fotos", "verano: /home/ana/fotos/verano"), "Bajamos dos carpetas."),
      s(renglones("..: /home/ana/fotos"), "El último «..» sube una: salimos de verano."),
    ],
    answer: "/home/ana/fotos",
  },
  {
    title: "Cinco órdenes seguidas",
    level: "medio",
    lesson: 8,
    kind: RUTAS,
    statement: "La carpeta C:\\Datos contiene Informes, con a.txt, b.txt y c.pdf, y Copia, que está vacía. Estás en C:\\Datos y escribes: 1) cd Informes; 2) copy *.txt ..\\Copia; 3) cd ..\\Copia; 4) del a.txt; 5) dir. ¿Qué sale en la pantalla con la última orden? ¿Qué queda en Informes?",
    steps: [
      s(renglones("estás en C:\\Datos\\Informes"), "Entramos en la carpeta con la primera orden."),
      s(renglones("Copia: a.txt, b.txt"), "Copiamos los que acaban en .txt. El PDF no entra."),
      s(renglones("estás en C:\\Datos\\Copia", "Copia: b.txt"), "Cambiamos de carpeta y borramos a.txt, pero el de Copia, que es donde estamos."),
      s(renglones("dir: b.txt", "Informes: a.txt, b.txt, c.pdf"), "Vemos lo que queda en cada una. Copiar no quita nada del origen."),
    ],
    answer: "Sale b.txt; en Informes siguen los tres ficheros",
  },
  // ── Arranque y mantenimiento ────────────────────────────────────────────
  {
    title: "Enciende, pero no encuentra el sistema",
    level: "medio",
    lesson: 2,
    kind: CUIDADO,
    statement: "Un ordenador enciende, comprueba el teclado y la memoria sin problemas y se queda con el mensaje «no se encuentra ningún dispositivo de arranque». ¿Hasta qué paso ha llegado? ¿Dónde hay que buscar el fallo?",
    steps: [
      s(renglones("1) firmware: ha funcionado"), "Miramos qué ha ido bien: el firmware ha comprobado el hardware y ha escrito el mensaje."),
      s(renglones("2) gestor de arranque: no se carga"), "Buscamos el paso siguiente: ir al disco de arranque. Ahí se ha parado."),
      s(renglones("disco desconectado o averiado", "firmware: otro disco elegido", "gestor borrado"), "Escribimos qué puede impedirlo. La RAM y el teclado quedan descartados."),
    ],
    answer: "Ha fallado al cargar el gestor: hay que mirar el disco y cuál tiene elegido el firmware",
  },
  {
    title: "Las costumbres de un portátil con SSD",
    level: "basico",
    lesson: 9,
    kind: CUIDADO,
    statement: "El dueño de un portátil con SSD hace esto: a) desfragmenta el disco cada semana; b) tiene antivirus, pero no lo actualiza desde hace un año; c) guarda una copia de sus trabajos en otra carpeta del mismo disco; d) instala las actualizaciones del sistema. ¿Qué está bien y qué cambiarías?",
    steps: [
      s(renglones("SSD: no se desfragmenta"), "a) Hay que dejar de hacerlo: no gana velocidad y el SSD se desgasta."),
      s(renglones("sin actualizar: no ve virus nuevos"), "b) Hay que actualizarlo, y que lo haga solo a diario."),
      s(renglones("mismo disco: se pierden las dos"), "c) La copia tiene que ir a otro aparato, como un disco externo o la nube."),
      s(renglones("actualizar: corrige fallos"), "d) Está bien: así se cierran los problemas de seguridad que se van descubriendo."),
    ],
    answer: "Está bien d); hay que cambiar a), b) y c)",
  },
];

/** Ningún ejercicio de este tema lleva dibujo. */
export const FIGURES: null[] = EXERCISES.map(() => null);

export default function SistemasEjercicios() {
  return <ExerciseNotebook id="inf6-ejercicios" title="Sistemas operativos" level="Fundamentos de Informática; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}

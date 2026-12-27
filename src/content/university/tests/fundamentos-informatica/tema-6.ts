import { renglones } from "@/components/lesson/notebook/uni-inf/tema6";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 6. Sistemas operativos: preguntas cortas de funciones, arranque, procesos, memoria virtual, rutas, drivers, comandos y seguridad. */
export const TEMA_6: TestQuestion[] = [
  {
    id: "i6-funcion",
    lesson: "que-hace-un-sistema-operativo",
    q: "¿Cuál de estas tareas no es del sistema operativo?",
    options: ["Repartir el tiempo de CPU", "Calcular el sueldo medio de una empresa", "Organizar los ficheros del disco", "Comunicarse con la impresora"],
    answer: 1,
    steps: [
      { say: "El S.O. administra los recursos de la máquina:", tex: renglones("CPU; memoria; ficheros; periféricos") },
      { say: "Un cálculo del usuario no es un recurso. Lo hace una aplicación:", tex: renglones("sueldo medio: hoja de cálculo") },
    ],
  },
  {
    id: "i6-tiempo-real",
    lesson: "que-hace-un-sistema-operativo",
    q: "El control de un airbag tiene que responder siempre en menos de 20 ms. ¿Qué sistema operativo necesita?",
    options: ["Uno de propósito general", "Uno con interfaz gráfica", "Uno multiusuario", "Uno de tiempo real"],
    answer: 3,
    steps: [
      { say: "Hay un plazo que no se puede pasar nunca:", tex: r`t < 20\ \text{ms}` },
      { say: "Garantizar plazos es lo que distingue a un tipo de sistema:", tex: renglones("tiempo real: siempre a tiempo") },
    ],
  },
  {
    id: "i6-cadena",
    lesson: "el-arranque",
    q: "Al encender el ordenador, ¿en qué orden se ejecutan estos programas?",
    options: ["Firmware, gestor de arranque y núcleo", "Gestor de arranque, firmware y núcleo", "Núcleo, firmware y gestor de arranque", "Firmware, núcleo y gestor de arranque"],
    answer: 0,
    steps: [
      { say: "El único que ya está en la placa base es el firmware:", tex: renglones("1) firmware") },
      { say: "Del disco carga el gestor, que es el que sabe dónde está el S.O.:", tex: renglones("2) gestor de arranque", "3) núcleo") },
    ],
  },
  {
    id: "i6-uefi",
    lesson: "el-arranque",
    q: "¿Qué ventaja tiene UEFI sobre la BIOS clásica?",
    options: ["Sustituye al sistema operativo", "Hace innecesario el disco", "Arranca desde discos de más de 2 TB", "Elimina los virus al encender"],
    answer: 2,
    steps: [
      { say: "Las dos son firmware y hacen el mismo trabajo:", tex: renglones("comprobar el hardware y arrancar") },
      { say: "UEFI es más moderna y admite discos más grandes:", tex: renglones("más de 2 TB") },
    ],
  },
  {
    id: "i6-proceso",
    lesson: "procesos",
    q: "¿Qué es un proceso?",
    options: ["Un fichero guardado en el disco", "Un programa en ejecución", "Una parte de la CPU", "Una orden escrita por el usuario"],
    answer: 1,
    steps: [
      { say: "Mientras está guardado, solo es un programa:", tex: renglones("disco: navegador") },
      { say: "Al abrirlo, se carga en la memoria y empieza a usar la CPU:", tex: renglones("en ejecución: proceso") },
    ],
  },
  {
    id: "i6-turnos",
    lesson: "procesos",
    q: "El quantum es de 10 ms y un proceso necesita 35 ms de CPU. ¿Cuántos turnos gasta?",
    options: ["3", "25", "4", "350"],
    answer: 2,
    steps: [
      { say: "Se divide el tiempo entre lo que dura un turno:", tex: r`\dfrac{35}{10} = 3{,}5` },
      { say: "El medio turno que falta también hay que pedirlo:", tex: r`3 + 1 = 4` },
    ],
  },
  {
    id: "i6-cuando-acaba",
    lesson: "procesos",
    q: "A y B necesitan 2 turnos de 20 ms cada uno y se alternan. Empieza A. ¿Cuándo acaba A?",
    options: ["A los 40 ms", "A los 60 ms", "A los 80 ms", "A los 20 ms"],
    answer: 1,
    steps: [
      { say: "Los turnos quedan así:", tex: r`\text{A},\ \text{B},\ \text{A},\ \text{B}` },
      { say: "El último de A es el tercero:", tex: r`3 \cdot 20 = 60\ \text{ms}` },
    ],
  },
  {
    id: "i6-nucleos",
    lesson: "procesos",
    q: "Un ordenador tiene 4 núcleos. ¿Cuántos procesos puede haber en marcha?",
    options: ["Como mucho, 4", "Exactamente 4", "Uno por usuario", "Muchos más de 4, por turnos"],
    answer: 3,
    steps: [
      { say: "Los núcleos dicen cuántos avanzan en el mismo instante:", tex: renglones("4 a la vez") },
      { say: "El S.O. los va cambiando cada pocos milisegundos:", tex: renglones("los demás esperan su turno") },
    ],
  },
  {
    id: "i6-monousuario",
    lesson: "procesos",
    q: "Un sistema operativo monousuario…",
    options: ["puede ser multitarea", "solo ejecuta un proceso", "ya no existe", "necesita una CPU para cada programa"],
    answer: 0,
    steps: [
      { say: "La palabra solo habla de cuántas personas lo usan:", tex: renglones("usuarios: 1") },
      { say: "Esa persona puede tener varios programas abiertos:", tex: renglones("procesos: música; editor") },
    ],
  },
  {
    id: "i6-ajeno",
    lesson: "usuarios",
    q: "En un sistema multiusuario, un programa de Ana, que no es administradora, intenta borrar un fichero de Luis. ¿Qué ocurre?",
    options: ["Lo borra, porque los dos usan la misma máquina", "Se apaga el ordenador", "El S.O. lo impide y da un error", "Lo borra, y Luis recibe un aviso"],
    answer: 2,
    steps: [
      { say: "Un proceso tiene los permisos de quien lo ha lanzado:", tex: renglones("proceso de Ana: permisos de Ana") },
      { say: "Con ellos no se puede tocar lo de otro usuario:", tex: renglones("fichero de Luis: error") },
    ],
  },
  {
    id: "i6-virtual",
    lesson: "memoria-virtual",
    q: "¿Qué es la memoria virtual?",
    options: ["Una memoria más rápida que la caché", "La RAM ampliada con espacio del disco", "La memoria de una tarjeta gráfica", "Una copia de seguridad en Internet"],
    answer: 1,
    steps: [
      { say: "En la RAM se dejan las páginas que se están usando:", tex: renglones("RAM: A1, B0") },
      { say: "Las demás esperan en el almacenamiento secundario:", tex: renglones("disco: A0, A2, B1") },
    ],
  },
  {
    id: "i6-llena",
    lesson: "memoria-virtual",
    q: "La RAM está llena y abres otro programa. ¿Qué pasa normalmente?",
    options: ["No se puede abrir", "Se borra un fichero del disco", "Se cierra el programa más antiguo", "Se abre, pero todo va más lento"],
    answer: 3,
    steps: [
      { say: "El S.O. hace sitio llevando páginas al disco:", tex: renglones("sale B0; entra C0") },
      { say: "Si luego hacen falta, hay que volver a traerlas, y el disco es lento:", tex: renglones("espera en cada cambio") },
    ],
  },
  {
    id: "i6-paginas",
    lesson: "memoria-virtual",
    q: "Un programa ocupa 30 KB y las páginas son de 4 KB. ¿Cuántas páginas necesita?",
    options: ["8", "7", "26", "120"],
    answer: 0,
    steps: [
      { say: "Se divide el tamaño entre el de una página:", tex: r`\dfrac{30}{4} = 7{,}5` },
      { say: "El trozo que sobra ocupa una página más:", tex: r`7 + 1 = 8` },
    ],
  },
  {
    id: "i6-relativa",
    lesson: "ficheros-y-rutas",
    q: "Estás en C:\\Datos\\Trabajo. ¿Cuál es la ruta relativa de C:\\Datos\\Fotos\\playa.jpg?",
    options: ["Fotos\\playa.jpg", "..\\..\\Fotos\\playa.jpg", "..\\Fotos\\playa.jpg", ".\\Fotos\\playa.jpg"],
    answer: 2,
    steps: [
      { say: "Las dos carpetas coinciden hasta Datos, así que se sube una vez:", tex: renglones("..") },
      { say: "Desde Datos se baja hasta el fichero:", tex: renglones("..\\Fotos\\playa.jpg") },
    ],
  },
  {
    id: "i6-driver",
    lesson: "drivers",
    q: "¿Qué es un driver?",
    options: ["El programa con el que el S.O. maneja un aparato", "La pieza de la placa base donde se enchufa", "Una parte del núcleo que reparte la CPU", "Un programa que busca virus"],
    answer: 0,
    steps: [
      { say: "Cada aparato entiende sus propias órdenes:", tex: renglones("impresora: sus órdenes") },
      { say: "El driver es el conjunto de funciones que las conoce:", tex: renglones("S.O. + driver + impresora") },
    ],
  },
  {
    id: "i6-quien-ficheros",
    lesson: "drivers",
    q: "¿Quién administra los ficheros y las carpetas?",
    options: ["El driver del disco", "El sistema operativo", "El firmware", "El controlador del disco"],
    answer: 1,
    steps: [
      { say: "El driver del disco lee y escribe bloques:", tex: renglones("driver: bloque 520") },
      { say: "Saber a qué fichero pertenece cada bloque es el sistema de ficheros:", tex: renglones("S.O.: 520 es de notas.txt") },
    ],
  },
  {
    id: "i6-comandos",
    lesson: "comandos-y-ventanas",
    q: "¿Cuál es una ventaja del intérprete de comandos?",
    options: ["Es muy intuitivo", "Hace más rápidos los programas gráficos", "No hay que aprender nada para usarlo", "Permite operaciones masivas y desatendidas"],
    answer: 3,
    steps: [
      { say: "Una sola orden se aplica a muchos ficheros:", tex: renglones("copy *.txt ..\\Copia") },
      { say: "Las órdenes se pueden dejar escritas para que se ejecuten solas:", tex: renglones("cada noche, sin nadie delante") },
    ],
  },
  {
    id: "i6-asterisco",
    lesson: "comandos-y-ventanas",
    q: "Una carpeta contiene a.txt, b.txt, texto.pdf y foto.jpg. ¿Cuántos ficheros copia la orden «copy *.txt ..\\Copia»?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    steps: [
      { say: "El asterisco vale por cualquier nombre, pero el final tiene que ser .txt:", tex: renglones("*.txt") },
      { say: "Cumplen eso dos de los cuatro:", tex: renglones("a.txt; b.txt") },
    ],
  },
  {
    id: "i6-cortafuegos",
    lesson: "seguridad-y-mantenimiento",
    q: "¿De qué se ocupa un cortafuegos?",
    options: ["De buscar virus en los ficheros", "De enfriar el procesador", "De controlar las conexiones de red", "De hacer copias de seguridad"],
    answer: 2,
    steps: [
      { say: "Está entre el ordenador y la red:", tex: renglones("ordenador; cortafuegos; red") },
      { say: "Decide qué conexiones pasan en cada sentido:", tex: renglones("salientes; entrantes") },
    ],
  },
  {
    id: "i6-ssd",
    lesson: "seguridad-y-mantenimiento",
    q: "Un portátil tiene un SSD. ¿Qué tarea de mantenimiento no hace falta?",
    options: ["Actualizar el sistema operativo", "Hacer copias de seguridad", "Actualizar el antivirus", "Desfragmentar el disco"],
    answer: 3,
    steps: [
      { say: "Desfragmentar junta los trozos de cada fichero, para mover menos el brazo del disco duro:", tex: renglones("disco duro: se lee antes") },
      { say: "Un SSD no tiene ninguna pieza que se mueva:", tex: renglones("SSD: tarda casi lo mismo") },
    ],
  },
];

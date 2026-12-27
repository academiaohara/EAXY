import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 6 (Sistemas operativos), en el orden de `options`. */
export const OPCIONES_TEMA_6: Record<string, OptionWhy> = {
  "i6-funcion": ["Sí es suya: es la gestión de procesos.", null, "Sí es suya: es el sistema de ficheros.", "Sí es suya: es la gestión de periféricos."],
  "i6-tiempo-real": ["Atiende a muchos programas y no garantiza ningún plazo.", "Las ventanas no hacen que conteste a tiempo.", "Aquí no hay varias personas trabajando.", null],
  "i6-cadena": [null, "El gestor está en el disco: alguien tiene que cargarlo antes.", "El núcleo es el último en cargarse.", "Al núcleo lo carga el gestor, así que va detrás de él."],
  "i6-uefi": ["Solo lo pone en marcha.", "El S.O. sigue estando en un disco.", null, "Eso lo hace un antivirus, con el sistema ya en marcha."],
  "i6-proceso": ["Eso es el programa, mientras nadie lo abre.", null, "Las partes de la CPU son la unidad de control, la ALU y los registros.", "Eso es un comando."],
  "i6-turnos": ["En 3 turnos solo hace 30 ms.", "Se ha restado en vez de dividir.", null, "Se ha multiplicado en vez de dividir."],
  "i6-cuando-acaba": ["Sería así si B no estuviera en medio.", null, "A esa hora acaba B.", "Ahí acaba su primer turno, y le falta otro."],
  "i6-nucleos": ["Ese es el número de los que avanzan en el mismo instante.", "Un ordenador normal tiene más de cien.", "Cada usuario puede tener muchos.", null],
  "i6-monousuario": [null, "El número de usuarios no limita el de procesos.", "Sigue habiendo aparatos que los usan.", "Los programas comparten la CPU por turnos."],
  "i6-ajeno": ["Compartir la máquina no da permiso sobre los ficheros de los demás.", "Un error de un proceso no afecta al resto.", null, "No llega a borrarse."],
  "i6-virtual": ["Es más lenta, porque una parte está en el disco.", null, "Esa es una memoria aparte, con su propio chip.", "No guarda copias: es sitio para los programas abiertos."],
  "i6-llena": ["La memoria virtual hace sitio usando el disco.", "Tus ficheros no se tocan.", "No se cierra: solo pasan al disco sus páginas sin usar.", null],
  "i6-paginas": [null, "En 7 páginas caben 28 KB, y faltan 2.", "Se ha restado en vez de dividir.", "Se ha multiplicado en vez de dividir."],
  "i6-relativa": ["Buscaría Fotos dentro de Trabajo.", "Sube hasta la raíz, y Fotos no está ahí.", null, "El punto es la carpeta actual: buscaría Fotos dentro de Trabajo."],
  "i6-driver": [null, "Esa pieza es el controlador, o el puerto.", "De repartir la CPU se ocupa el núcleo, pero eso no es un driver.", "Eso es un antivirus."],
  "i6-quien-ficheros": ["Solo sabe leer y escribir bloques del disco.", null, "Solo trabaja durante el arranque.", "Es la pieza que une el disco con el ordenador."],
  "i6-comandos": ["Eso es una ventaja de las ventanas.", "Los pone en marcha, pero van igual de rápido.", "Hay que conocer los comandos.", null],
  "i6-asterisco": ["El asterisco vale para todos los que acaban en .txt, no solo para el primero.", null, "texto.pdf no acaba en .txt.", "Con *.txt no se eligen todos; para eso está *.*"],
  "i6-cortafuegos": ["Eso lo hace un antivirus.", "Eso lo hacen el disipador y el ventilador.", null, "Las copias se hacen con otro programa."],
  "i6-ssd": ["Hace falta con cualquier disco: corrige fallos.", "Un SSD también se puede estropear.", "Los virus no dependen del tipo de disco.", null],
};

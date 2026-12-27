import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 9 lecciones del Tema 6 de Fundamentos de Informática, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const F01_DOUBTS: Pages = [
  [
    d("programa-sin", "¿Un programa funciona sin S.O.?", "Un programa normal, no: cuenta con el sistema para usar la pantalla, el disco o la red.", "Los aparatos muy sencillos llevan un único programa que lo hace todo."),
    d("navegador", "¿El navegador es parte del S.O.?", "No: es una aplicación, aunque venga instalado.", "El S.O. es lo que hace posible que se ejecute."),
  ],
  [d("usuario", "¿Y si preguntan desde el usuario?", "Entonces se habla de la interfaz, de ejecutar aplicaciones y de acceder a ficheros y aparatos con seguridad.", "Fíjate bien en qué punto de vista pide el enunciado.")],
  [
    d("movil", "¿El de un móvil es empotrado?", "Los móviles se han puesto muchas veces entre los empotrados. Hoy ejecutan todo tipo de aplicaciones y se parecen más a uno de propósito general.", "En el examen, piensa en una lavadora o en el control de un coche."),
    d("rapido", "¿Tiempo real es ser muy rápido?", "No exactamente: es cumplir siempre un plazo. Puede ser de una milésima o de un segundo.", "Lo grave es contestar tarde, aunque sea una sola vez."),
  ],
  [d("lista", "¿Basta con la lista?", "Con los cuatro nombres y la frase de los recursos, sí.", "Si sobra tiempo, añade medio renglón a cada uno.")],
  [d("media", "¿Por qué la nota media no?", "Porque es un cálculo del usuario. Lo hace una hoja de cálculo o un programa tuyo.", "El S.O. le da CPU y memoria a ese programa, pero no calcula la nota.")],
];

export const F02_DOUBTS: Pages = [
  [d("firmware-donde", "¿El firmware está en el disco?", "No: va en una memoria de la placa base. Por eso un ordenador sin disco también enciende y avisa.", "Es la ROM que se vio en el Tema 5.")],
  [
    d("dos-so", "¿Puedo tener dos sistemas instalados?", "Sí. El gestor de arranque pregunta cuál quieres usar.", "Con uno solo, arranca directamente y no se ve nada."),
    d("por-que-no", "¿Por qué no carga el núcleo el firmware?", "Porque lo hace el fabricante de la placa, que no sabe qué sistema vas a instalar.", "El gestor sí sabe dónde está el núcleo."),
  ],
  [d("bios-vieja", "¿Está mal decir BIOS?", "En la calle se entiende. En el examen, BIOS y UEFI son dos clases de firmware.", "UEFI es la que lleva cualquier ordenador actual.")],
  [d("firmware-so", "¿El S.O. es parte del firmware?", "No: el firmware está en la placa y el S.O., en el disco.", "Son dos programas distintos, y el primero acaba dando paso al segundo.")],
  [d("nucleo-control", "¿No es lo mismo cargarlo que darle el control?", "No. Primero se copia el núcleo en la RAM; luego la CPU empieza a ejecutarlo.", "Por eso son dos filas.")],
];

export const F03_DOUBTS: Pages = [
  [d("dos-ventanas", "¿Dos ventanas son dos procesos?", "A veces. Depende de cómo esté hecho el programa.", "En el administrador de tareas se ven todos los procesos que hay.")],
  [
    d("nucleos", "¿Y con ocho núcleos?", "Avanzan ocho procesos en el mismo instante. Los demás siguen por turnos.", "Un ordenador normal tiene más de cien procesos."),
    d("quantum-corto", "¿Por qué no dar turnos más largos?", "Porque los demás esperarían demasiado y todo iría a saltos.", "Si fueran demasiado cortos, se perdería el tiempo cambiando de proceso."),
  ],
  [d("mono-hoy", "¿Quedan sistemas monousuario?", "Sí. Decir que ya no existen es falso.", "En muchos aparatos trabaja una sola persona cada vez.")],
  [d("quantum-sobra", "¿Y si acaba antes de gastar el turno?", "El S.O. pasa al siguiente en ese momento. El tiempo que sobra no se pierde.", "Por eso el último turno puede ser más corto.")],
  [d("c-acaba", "¿Qué pasa con C después de su turno?", "Ha terminado: sale de la lista y ya no se le da la CPU.", "Desde ahí se alternan A y B.")],
];

export const F04_DOUBTS: Pages = [
  [d("copiar-pegar", "¿Entonces cómo copio de un programa a otro?", "A través del S.O.: un programa le deja el texto y el otro se lo pide.", "Ninguno de los dos entra en la memoria del otro.")],
  [
    d("compartir", "¿No se puede compartir una carpeta?", "Sí, si su dueño da permiso. Lo que no se puede es entrar sin él.", "Los permisos se guardan en el sistema de ficheros."),
    d("mi-ordenador", "¿En mi ordenador soy administrador?", "Casi siempre. Por eso Windows pide confirmación antes de instalar algo.", "Así un programa no lo hace sin que te enteres."),
  ],
  [d("no-responde", "¿Es lo de «el programa no responde»?", "Se parece. Ahí el proceso está bloqueado, y lo puedes cerrar tú desde el administrador de tareas.", "En una excepción es el S.O. el que detecta el error.")],
  [d("admin-proceso", "¿El administrador puede tocar otro proceso?", "Puede cerrarlo, pero su proceso tampoco escribe sin más en la memoria de otro.", "Aislar los procesos protege también de los errores.")],
  [d("a-la-vez", "¿Cómo trabajan dos a la vez en una máquina?", "Conectándose a ella por la red, cada uno desde su sitio.", "Así funcionan los servidores.")],
];

export const F05_DOUBTS: Pages = [
  [d("pagina-tamano", "¿Cuánto mide una página?", "Lo más común son 4 KB. Es el mismo tamaño para todos los programas.", "Así, cualquier página cabe en cualquier hueco de la RAM.")],
  [
    d("virtual-cache", "¿Es lo mismo que la caché?", "No. La caché acelera la RAM; la memoria virtual la amplía.", "Una está entre la CPU y la RAM, y la otra, en el disco."),
    d("quien", "¿Quién la gestiona?", "El S.O., con ayuda de una pieza de la CPU: la unidad de gestión de memoria.", "Los programas no se enteran."),
  ],
  [d("mas-ram", "¿Por eso va mejor con más RAM?", "Sí: caben más páginas y hay que ir menos veces al disco.", "Si ya te sobra RAM, poner más no se nota.")],
  [d("redondeo", "¿Por qué una vez arriba y otra abajo?", "Un trozo de programa necesita su página aunque no la llene. En cambio, en medio hueco de RAM no cabe ninguna.", "Piensa en qué pasa con lo que sobra.")],
  [d("cualquiera", "¿Cómo sabe el S.O. cuáles se van a usar?", "No lo sabe seguro. Lo estima: suele sacar las que llevan más tiempo sin usarse.", "En el reto, las estrellas te lo dicen.")],
];

export const F06_DOUBTS: Pages = [
  [
    d("fichero-archivo", "¿Fichero y archivo son lo mismo?", "Sí, y también carpeta y directorio.", "En el examen se usan los dos nombres."),
    d("formatear", "¿Qué hace formatear un disco?", "Crea un sistema de ficheros vacío, en el que solo existe la raíz.", "Lo que había deja de estar accesible."),
  ],
  [d("mismo-nombre", "¿Puede haber dos notas.txt?", "Sí, en carpetas distintas. Tendrán distinto nombre completo.", "En la misma carpeta, no.")],
  [d("para-que", "¿Para qué sirve la relativa?", "Para que siga valiendo si mueves la carpeta entera a otro sitio.", "En Python se usa al abrir un fichero que está junto al programa.")],
  [d("absoluta-siempre", "¿No es más fácil la absoluta?", "Es más segura, porque vale desde cualquier carpeta. La relativa suele ser más corta.", "Pon la que pida el enunciado.")],
  [d("por-que-dos", "¿Por qué hay que subir dos veces?", "De Python se sube a Trabajo y de Trabajo, a Datos. Fotos está dentro de Datos.", "Mira en el árbol dónde se separan los dos caminos.")],
];

export const F07_DOUBTS: Pages = [
  [d("sin-driver", "¿Qué pasa si no hay driver?", "El aparato está enchufado, pero el S.O. no sabe manejarlo y no funciona.", "A veces funciona solo en parte, con uno genérico.")],
  [
    d("teclado-driver", "¿El teclado también tiene driver?", "Sí. El sistema trae uno que vale para casi todos, y por eso no lo instalas.", "Los aparatos más especiales necesitan el suyo."),
    d("actualizar-driver", "¿Hay que actualizarlos?", "Conviene: corrigen fallos, como cualquier programa.", "Muchas veces los actualiza el propio sistema."),
  ],
  [d("expulsar", "¿Por qué hay que expulsar el USB?", "Porque puede quedar algo sin escribir. El S.O. lo termina y desactiva el aparato.", "Si lo sacas antes, un fichero puede quedar a medias.")],
  [d("ficheros-driver", "¿El driver del disco no lleva los ficheros?", "No: solo lee y escribe bloques. Las carpetas y los nombres los lleva el S.O.", "Es una pregunta trampa típica.")],
  [d("controlador-pieza", "¿Dónde está el controlador?", "En la placa base o en una tarjeta. Por ejemplo, el controlador USB maneja los puertos USB.", "Se vio en el Tema 5, con los periféricos.")],
];

export const F08_DOUBTS: Pages = [
  [d("abrir-cmd", "¿Cómo lo abro en Windows?", "Busca «símbolo del sistema» o «cmd» en el menú de inicio.", "Con dir y cd no puedes estropear nada: solo miran y se mueven.")],
  [d("ls", "¿En Linux son los mismos?", "La idea es la misma, con otros nombres: ls en vez de dir y cp en vez de copy.", "El comando cd se llama igual.")],
  [
    d("desatendida", "¿Qué es una operación desatendida?", "La que se hace sola, sin nadie delante, como una copia programada cada noche.", "Las órdenes se dejan escritas en un fichero."),
    d("lenguaje", "¿El intérprete es un lenguaje?", "Es un programa que entiende un lenguaje de órdenes. Por eso se dice que lo incorpora.", "Con él se pueden hacer bucles y condiciones, como en Python."),
  ],
  [d("depende-so", "¿Forma parte del S.O.?", "Todo S.O. incluye una interfaz, pero no es el núcleo: se puede cambiar por otra.", "En Linux se elige entre varios escritorios.")],
  [d("orden-carpeta", "¿Por qué falla cd ..\\Copia al principio?", "Al empezar estás en Datos. Con «..» subes a C:\\, y ahí no hay ninguna carpeta Copia.", "Entra antes en Trabajo.")],
];

export const F09_DOUBTS: Pages = [
  [d("linux-virus", "¿En Linux o en Mac no hay virus?", "Hay menos, pero los hay. Ningún S.O. está libre.", "Basta con que alguien escriba uno para él.")],
  [
    d("tapado", "¿Un cortafuegos quita un virus?", "No. Puede impedir que se comunique, pero el fichero sigue infectado.", "Limpiarlo es trabajo del antivirus."),
    d("cookies", "¿Las cookies son programas espía?", "No: son datos que guarda una página en tu navegador. Algunas sirven para seguirte, pero no son programas.", "Se pueden borrar desde el navegador."),
  ],
  [d("ssd-frag", "¿Por qué en un SSD no?", "Porque no tiene que mover ninguna pieza: tarda casi lo mismo estén los trozos juntos o separados.", "Desfragmentarlo solo lo desgasta.")],
  [d("dejar-blanco", "¿Contesto si dudo?", "Con esta puntuación, sí. Al azar aciertas la mitad, y cada acierto suma el doble de lo que resta un fallo.", "Mira siempre cómo puntúa el enunciado, porque puede cambiar.")],
  [d("so-fallo", "¿Un fallo del S.O. no lo ve el antivirus?", "No: no es un virus, sino un error que otros pueden aprovechar para entrar.", "Se cierra instalando la actualización.")],
];

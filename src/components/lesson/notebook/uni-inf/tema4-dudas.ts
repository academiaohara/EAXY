import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 8 lecciones del Tema 4 de Fundamentos de Informática, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const D01_DOUBTS: Pages = [
  [d("espacio", "¿El problema es que ocupa más?", "Eso es lo de menos. Lo grave es que los datos dejan de coincidir.", "Si un dato está en un solo sitio, no puede contradecirse.")],
  [
    d("nombre-basta", "¿Por qué no guardo el nombre en vez del número?", "Porque puede haber dos clientes con el mismo nombre, y no sabrías de cuál es el pedido.", "El número es distinto para cada uno."),
    d("producto-tabla", "¿Producto no debería ir en otra tabla?", "Sí. Si interesa su precio o hay varios por pedido, necesita su propia tabla.", "Se ve en la lección 4: pedidos y productos."),
  ],
  [d("excel", "¿Es lo mismo que una hoja de cálculo?", "Se parecen, pero en una base de datos cada columna tiene un tipo fijo y las tablas están unidas por claves.", "En una hoja puedes escribir cualquier cosa en cualquier celda.")],
  [d("plural", "¿Importa cómo llame a las tablas?", "No, mientras se entienda. Lo habitual es un nombre en plural: Clientes, Coches.", "Los campos van en singular: Nombre, Modelo.")],
  [d("enviado", "¿Enviado es del cliente?", "No: un cliente puede tener un pedido enviado y otro sin enviar.", "Pregúntate si el dato cambia de un pedido a otro. Si cambia, es del pedido.")],
];

export const D02_DOUBTS: Pages = [
  [
    d("dni-pk", "¿Estaría mal usar el DNI como clave?", "No. Si es obligatorio y no se repite, vale.", "Un Id propio evita problemas: hay personas sin DNI, y un dato mal escrito habría que corregirlo en todas las tablas."),
    d("dos-campos", "¿La clave puede ser de dos campos?", "Sí: entonces lo que no se repite es la pareja.", "Se usa sobre todo en las tablas intermedias."),
  ],
  [d("mismo-nombre-fk", "¿Tienen que llamarse igual?", "No es obligatorio, pero ayuda: se ve a dónde apunta.", "Lo que sí debe coincidir es el tipo de dato.")],
  [d("fk-vacia", "¿Una clave ajena puede estar vacía?", "Puede, si se permite: por ejemplo, un empleado que aún no tiene departamento.", "Lo que no puede es tener un valor que no exista en la otra tabla.")],
  [d("orden-tablas", "¿Qué se rellena antes?", "La tabla a la que se apunta. Sin el programa, no se puede guardar su episodio.", "Primero el lado que no depende de nadie.")],
  [d("cliente-repetido", "¿El cliente 1 no sale dos veces?", "Sí, y está bien: IdCliente es clave ajena en Pedidos y se puede repetir.", "Lo que no se repite es IdPedido.")],
];

export const D03_DOUBTS: Pages = [
  [
    d("cero", "¿Y si un cliente no ha pedido nada?", "La relación sigue siendo 1:n. La n quiere decir «los que sean», también ninguno.", "Se mira el máximo que puede haber, no lo que pasa hoy."),
    d("uno-uno", "¿Puede ser 1:1?", "Sí: un país y su capital. Se guarda la clave de una en la otra, en la que prefieras.", "Es poco frecuente, y muchas veces basta con una sola tabla."),
  ],
  [d("varios-campos", "¿Y si pongo Pedido1, Pedido2, Pedido3?", "No sirve: ¿qué pasa con el cuarto? Y casi todas las casillas quedarían vacías.", "La clave en el lado n vale para cualquier cantidad.")],
  [d("al-reves", "¿Cómo sé los pedidos de un cliente?", "Buscando en Pedidos todas las filas con su IdCliente.", "Con el cliente 1 salen el 101 y el 103.")],
  [d("cual-n", "¿Cómo sé en qué lado va la n?", "Di la frase entera: «una editorial, varios libros». La n va con la palabra «varios».", "Y la clave ajena, en esa misma tabla.")],
  [d("id-pais-hotel", "¿Pongo también IdPaís en Hoteles?", "No: con la ciudad ya se sabe el país.", "Repetirlo es redundancia: podrían no coincidir.")],
];

export const D04_DOUBTS: Pages = [
  [d("n-y-m", "¿Por qué n y m, y no n y n?", "Para indicar que los dos números no tienen por qué ser iguales.", "También verás escrito n:n o N:M. Es lo mismo.")],
  [
    d("nombre-intermedia", "¿Cómo se llama la tabla intermedia?", "Como quieras. Si hay un nombre natural, úsalo: Matrículas, Préstamos, Compras.", "Si no, junta los dos: ObraExposición."),
    d("lado-n", "¿Por qué está en el lado n de las dos?", "Porque un pedido aparece en varias líneas, y cada línea es de un solo pedido. Con el producto pasa igual.", "Es la tabla que guarda las claves ajenas."),
  ],
  [d("cual-uso", "¿Cuál uso en el examen?", "El Id propio: siempre es correcto.", "Si usas la pareja como clave, marca las dos como PK y también como FK.")],
  [d("papel-actor", "¿Papel no es del actor?", "No: el mismo actor hace un papel distinto en cada película.", "Si un dato cambia al cambiar cualquiera de los dos, es de la relación.")],
  [d("nota-asignatura", "¿Por qué la nota no va en Alumnos?", "Porque un alumno tiene una nota en cada asignatura, y en Alumnos solo tiene una fila.", "En Matrículas hay una fila por alumno y asignatura.")],
];

export const D05_DOUBTS: Pages = [
  [d("que-dibujo", "¿Dibujo el E-R o las tablas?", "Lo que pida el enunciado. Si deja elegir, las tablas con sus claves suelen ser más rápidas.", "Los dos dicen lo mismo.")],
  [d("lado-numero", "¿El número no va en el otro lado?", "Va junto a la entidad que se cuenta. «Varios pedidos»: la n, al lado de Pedidos.", "Así, al pasar a tablas, la clave ajena va donde está la n.")],
  [
    d("tabla-1n", "¿Puedo hacer tabla también para una 1:n?", "Funciona, pero sobra: con un campo es suficiente.", "En el examen se espera la clave ajena."),
    d("mismo-nombre-tabla", "¿La tabla nueva se llama como el rombo?", "No hace falta: aquí el rombo dice «lleva» y la tabla se llama Líneas.", "Elige un nombre que se entienda."),
  ],
  [d("fecha-consulta", "¿Por qué la fecha va en Consultas?", "Porque es de cada visita: el mismo paciente va varios días.", "Depende del médico, del paciente y del momento.")],
  [d("cuantas-tablas", "¿Cuántas tablas salen?", "Cinco: cuatro entidades y la relación n:m.", "Las dos 1:n se resuelven con una clave ajena.")],
];

export const D06_DOUBTS: Pages = [
  [
    d("dni-numero", "¿El DNI es número o texto?", "Con letra, texto. Si el enunciado dice que es un número sin letra, Número (entero largo).", "Manda lo que diga el enunciado, sobre todo si pide una regla con > y <."),
    d("fk-tipo", "¿Qué tipo lleva una clave ajena?", "Número (entero largo), si apunta a una clave de autonumeración.", "No se pone Autonumeración: el valor lo eliges tú, no el gestor."),
  ],
  [d("y-and", "¿Y es lo mismo que and?", "Sí. El Access en español usa Y y O; en inglés, And y Or.", "Funcionan igual que en las tablas de verdad del Tema 1.")],
  [d("sin-dupl-requerido", "¿Sin duplicados impide dejarlo vacío?", "No: varias filas podrían quedar vacías. Hay que marcar las dos cosas.", "Solo la clave principal lo cumple todo a la vez.")],
  [d("exclusive", "¿Y si dijera «ambos inclusive»?", "Entonces llevaría el igual: >=1000 Y <=53000.", "Es el detalle que más se mira en este apartado.")],
  [d("o-siempre", "¿Por qué con O vale todo?", "Porque cualquier número es mayor que 1 o menor que 200.", "Un intervalo exige las dos cosas: Y.")],
];

export const D07_DOUBTS: Pages = [
  [d("mostrar", "¿Puedo poner un criterio sin ver el campo?", "Sí: se añade el campo y se desmarca la casilla Mostrar.", "Si el enunciado pide ver todos los campos usados, se deja marcada.")],
  [d("mezcla", "¿Cómo escribo «A y B, o bien C»?", "A y B en la fila Criterios; C, en la fila de debajo.", "Lo que vale para las dos partes hay que escribirlo en las dos filas.")],
  [
    d("otras-cuentas", "¿Solo se puede sumar?", "También contar, hacer la media (Promedio), o sacar el mínimo y el máximo.", "Se elige en la fila Total de la rejilla."),
    d("sin-relacion", "¿Y si las tablas no están relacionadas?", "Salen todas las combinaciones: cada vendedor con cada venta. Es señal de que falta unir las claves.", "Por eso primero se crean las relaciones."),
  ],
  [d("cantidad-visible", "¿Tengo que mostrar la cantidad?", "Solo si te la piden. El campo hace falta igualmente, para escribir el criterio.", "Se puede desmarcar Mostrar.")],
  [d("cien", "¿Sale el Yoyó, que tiene 100?", "No: 100 no es mayor que 100, y su precio es 5, que no es menor que 5.", "Los valores del borde son los que hay que mirar.")],
];

export const D08_DOUBTS: Pages = [
  [d("autor-dato", "¿Cómo sé si algo es tabla o campo?", "Si el enunciado guarda datos de ello, es una tabla. Si es un dato suelto, un campo.", "De la editorial se guardan nombre y país: es una tabla.")],
  [d("no-lo-dice", "¿Y si el enunciado no lo aclara?", "Elige lo más razonable y escríbelo: «supongo que cada libro es de una editorial».", "Una suposición escrita suele aceptarse.")],
  [d("socios-libros", "¿No uno Socios con Libros?", "Ya no: su relación pasa por Préstamos.", "Si dibujas las dos cosas, la relación está repetida.")],
  [d("orden-escribir", "¿Importa el orden en que las escribo?", "No para la nota, pero empezar por las que no tienen claves ajenas ayuda a no olvidarse de ninguna.", "Las intermedias van al final.")],
  [d("huecos-vacios", "¿Por qué hay huecos vacíos?", "Porque no todas las tablas guardan una clave ajena: las del lado 1 no la llevan.", "Monitores y Socios están siempre en el lado 1.")],
];

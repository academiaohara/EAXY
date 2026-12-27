import { py, renglones, tabla4 } from "@/components/lesson/notebook/uni-inf/tema4";
import type { TestQuestion } from "../types";

/** Tema 4. Bases de datos: preguntas cortas de claves, relaciones, diseño, reglas y consultas. */
export const TEMA_4: TestQuestion[] = [
  {
    id: "i4-redundancia",
    lesson: "tablas-y-campos",
    q: "En una tabla de pedidos se escribe el teléfono del cliente en cada pedido. ¿Cuál es el problema principal?",
    options: ["Los teléfonos no se pueden guardar como texto", "Si cambia, puede quedar distinto en unas filas y en otras", "La tabla se queda sin clave principal", "Un cliente solo podría hacer un pedido"],
    answer: 1,
    steps: [
      { say: "El mismo dato está escrito en varias filas:", tex: renglones("pedido 1: 600 111", "pedido 2: 600 111") },
      { say: "Al corregir solo una, la tabla se contradice:", tex: renglones("pedido 1: 600 999", "pedido 2: 600 111") },
    ],
  },
  {
    id: "i4-sgbd",
    lesson: "tablas-y-campos",
    q: "¿Qué es un sistema de gestión de bases de datos (SGBD)?",
    options: ["El conjunto de datos guardados", "La tabla principal de una base de datos", "El diagrama con las entidades y sus relaciones", "El programa con el que se crean, guardan y consultan los datos"],
    answer: 3,
    steps: [
      { say: "Los datos y el programa que los maneja son dos cosas:", tex: renglones("base de datos: la información", "SGBD: el programa") },
      { say: "Ejemplos de programa:", tex: renglones("Access; MySQL; Oracle") },
    ],
  },
  {
    id: "i4-pk",
    lesson: "clave-principal-y-ajena",
    q: "¿Qué debe cumplir la clave principal de una tabla?",
    options: ["No repetirse ni estar vacía", "Ser siempre un número", "Existir también en otra tabla", "Ser el primer campo por orden alfabético"],
    answer: 0,
    steps: [
      { say: "Sirve para señalar una sola fila, así que no se puede repetir:", tex: renglones("IdCliente = 2: una fila") },
      { say: "Y toda fila tiene que poder señalarse, así que no puede faltar.", tex: renglones("IdCliente vacío: no se guarda") },
    ],
  },
  {
    id: "i4-fk",
    lesson: "clave-principal-y-ajena",
    q: "En Pedidos, el campo IdCliente es clave ajena. ¿Qué afirmación es cierta?",
    options: ["No se puede repetir en Pedidos", "Tiene que ser también la clave principal de Pedidos", "Se puede repetir, pero cada valor debe existir en Clientes", "Puede tener cualquier valor, exista o no el cliente"],
    answer: 2,
    steps: [
      { say: "Un cliente hace varios pedidos, y su número sale en todos:", tex: renglones("(101; 1); (103; 1)") },
      { say: "El gestor comprueba que ese cliente exista:", tex: renglones("(104; 7): se rechaza, no hay cliente 7") },
    ],
  },
  {
    id: "i4-cascada",
    lesson: "clave-principal-y-ajena",
    q: "Un cliente tiene 4 pedidos y la relación exige integridad referencial, con borrado en cascada. ¿Qué ocurre al borrar el cliente?",
    options: ["Se borran el cliente y sus 4 pedidos", "El gestor no deja borrarlo", "Se borra el cliente y los pedidos quedan sin dueño", "Se borran los 4 pedidos y el cliente se queda"],
    answer: 0,
    steps: [
      { say: "La integridad no permite pedidos de un cliente que no existe.", tex: renglones("IdCliente: tiene que existir") },
      { say: "La cascada lo resuelve borrando también las filas que apuntan a él:", tex: renglones("1 cliente + 4 pedidos") },
    ],
  },
  {
    id: "i4-lado-n",
    lesson: "relacion-1-n",
    q: "Un departamento tiene varios empleados y cada empleado está en un departamento. ¿Dónde va la clave ajena?",
    options: ["IdEmpleado, en Departamentos", "IdDepartamento, en Empleados", "Una en cada tabla", "En una tabla intermedia"],
    answer: 1,
    steps: [
      { say: "Leemos la relación en los dos sentidos:", tex: renglones("Departamentos 1:n Empleados") },
      { say: "La clave ajena va en el lado n:", tex: tabla4("Empleados", "*IdEmpleado", "Nombre", "#IdDepartamento") },
    ],
  },
  {
    id: "i4-tipo-nm",
    lesson: "relacion-n-m",
    q: "¿Cuál de estas relaciones es n:m?",
    options: ["Un libro y sus páginas", "Un país y su capital", "Una calle y sus portales", "Una canción y las listas de reproducción que la incluyen"],
    answer: 3,
    steps: [
      { say: "Buscamos la que tiene «varios» en los dos sentidos:", tex: renglones("una canción: varias listas", "una lista: varias canciones") },
      { say: "En las demás, uno de los sentidos da «uno»:", tex: renglones("una página: un libro") },
    ],
  },
  {
    id: "i4-tres-tablas",
    lesson: "relacion-n-m",
    q: "¿Cómo se guarda una relación n:m entre Alumnos y Asignaturas?",
    options: ["Con una clave ajena en Alumnos", "Con una clave ajena en Asignaturas", "Con una tabla más, que tiene las claves de las dos", "Juntando las dos en una sola tabla"],
    answer: 2,
    steps: [
      { say: "En ninguna de las dos tablas cabe una lista de claves:", tex: renglones("IdAsignatura: 3; 5; 8") },
      { say: "Se crea una fila por cada pareja en una tabla nueva:", tex: tabla4("Matrículas", "*IdMatrícula", "#IdAlumno", "#IdAsignatura") },
    ],
  },
  {
    id: "i4-dato-relacion",
    lesson: "relacion-n-m",
    q: "Un corredor participa en varias carreras, y en cada una lleva un dorsal distinto. ¿Dónde se guarda el dorsal?",
    options: ["En la tabla intermedia", "En Corredores", "En Carreras", "En Corredores y en Carreras"],
    answer: 0,
    steps: [
      { say: "El dorsal cambia con la carrera, aunque el corredor sea el mismo:", tex: renglones("corredor 1, carrera 4: 27", "corredor 1, carrera 5: 80") },
      { say: "Depende de los dos, así que va con la pareja:", tex: tabla4("Inscripciones", "*IdInscripción", "#IdCorredor", "#IdCarrera", "Dorsal") },
    ],
  },
  {
    id: "i4-rombo",
    lesson: "entidad-relacion",
    q: "En un diagrama entidad-relación, ¿qué representa un rombo?",
    options: ["Una entidad", "Una relación entre entidades", "Un atributo", "Una clave ajena"],
    answer: 1,
    steps: [
      { say: "Cada figura tiene su papel:", tex: renglones("rectángulo: entidad", "óvalo: atributo") },
      { say: "Queda el rombo, que une dos rectángulos con un verbo:", tex: renglones("Clientes, hace, Pedidos") },
    ],
  },
  {
    id: "i4-cuantas",
    lesson: "entidad-relacion",
    q: "Un diagrama tiene 4 entidades, 2 relaciones 1:n y 1 relación n:m. ¿Cuántas tablas salen?",
    options: ["4", "6", "7", "5"],
    answer: 3,
    steps: [
      { say: "Las relaciones 1:n se resuelven con una clave ajena: no añaden tablas.", tex: String.raw`4 + 0 = 4` },
      { say: "La n:m añade una:", tex: String.raw`4 + 1 = 5` },
    ],
  },
  {
    id: "i4-cuantas-fk",
    lesson: "el-problema-de-diseno",
    q: "Un diagrama tiene 4 entidades, 2 relaciones 1:n y 1 relación n:m. Al pasarlo a tablas, ¿cuántas claves ajenas hay en total?",
    options: ["4", "3", "2", "5"],
    answer: 0,
    steps: [
      { say: "Cada 1:n pone una clave ajena en el lado n:", tex: String.raw`2 \cdot 1 = 2` },
      { say: "La tabla de la n:m lleva dos:", tex: String.raw`2 + 2 = 4` },
    ],
  },
  {
    id: "i4-regla",
    lesson: "tipos-y-reglas",
    q: "La nota de un examen va de 0 a 10, ambos incluidos. ¿Qué regla de validación es la correcta?",
    options: [">=0 O <=10", ">0 Y <10", ">=0 Y <=10", "0 O 10"],
    answer: 2,
    steps: [
      { say: "Un intervalo exige las dos condiciones a la vez: se unen con Y.", tex: renglones("desde 0 Y hasta 10") },
      { say: "«Ambos incluidos» pide el igual en las dos:", tex: py(">=0 Y <=10") },
    ],
  },
  {
    id: "i4-requerido",
    lesson: "tipos-y-reglas",
    q: "El correo de un socio es imprescindible y no puede coincidir con el de otro. No es la clave principal. ¿Qué propiedades se marcan?",
    options: ["Solo Requerido", "Requerido, e Indexado sin duplicados", "Solo Indexado sin duplicados", "Una regla de validación"],
    answer: 1,
    steps: [
      { say: "«Imprescindible» es que no se pueda dejar vacío:", tex: renglones("Requerido: Sí") },
      { say: "«No puede coincidir» es que no se repita:", tex: renglones("Indexado: Sí (Sin duplicados)") },
    ],
  },
  {
    id: "i4-criterios",
    lesson: "consultas",
    q: "En una consulta se escribe >100 en Stock y <5 en Precio, en la misma fila de criterios. ¿Qué filas salen?",
    options: ["Las que cumplen al menos una de las dos", "Las que no cumplen ninguna", "Todas, ordenadas por precio", "Las que cumplen las dos"],
    answer: 3,
    steps: [
      { say: "Los criterios de la misma fila se unen con Y:", tex: renglones("Stock >100 Y Precio <5") },
      { say: "Una fila que solo cumple una no sale:", tex: renglones("stock 150, precio 9: V Y F = F") },
    ],
  },
  {
    id: "i4-agrupar",
    lesson: "consultas",
    q: "Una tabla tiene 12 ventas, de 3 vendedores distintos. La consulta agrupa por vendedor y suma la cantidad. ¿Cuántas filas salen?",
    options: ["12", "1", "3", "15"],
    answer: 2,
    steps: [
      { say: "Al agrupar, todas las ventas de un vendedor forman una sola fila:", tex: renglones("Ana: 10 + 5 + 20 = 35") },
      { say: "Hay una fila por grupo:", tex: renglones("3 vendedores: 3 filas") },
    ],
  },
];

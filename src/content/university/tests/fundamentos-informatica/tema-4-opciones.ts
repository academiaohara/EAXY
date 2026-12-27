import type { OptionWhy } from "../types";

/** «¿por qué no?» de las opciones que no valen del test del tema 4 (Bases de datos), en el orden de `options`. */
export const OPCIONES_TEMA_4: Record<string, OptionWhy> = {
  "i4-redundancia": ["Se guardan así, y está bien: el problema es repetirlos.", null, "Puede tenerla: por ejemplo, un IdPedido.", "Puede hacer varios; lo malo es que su teléfono sale en todos."],
  "i4-sgbd": ["Eso es la base de datos.", "Una tabla es parte de los datos, no el programa.", "Eso es el diagrama E-R.", null],
  "i4-pk": [null, "Puede ser un texto, como una matrícula.", "Eso se le pide a la clave ajena.", "El orden de los campos no importa."],
  "i4-fk": ["Entonces cada cliente podría hacer un solo pedido.", "La clave principal es IdPedido; IdCliente se repite.", null, "La integridad referencial lo impide."],
  "i4-cascada": [null, "Eso pasa sin la cascada.", "Es justo lo que la integridad referencial evita.", "Se pide borrar el cliente: sus pedidos van detrás de él."],
  "i4-lado-n": ["Un departamento tendría que guardar varios empleados en un campo.", null, "Con una basta; la otra no cabría en un campo.", "Solo hace falta en una relación n:m."],
  "i4-tipo-nm": ["Cada página es de un solo libro: es 1:n.", "Hay uno en cada lado: es 1:1.", "Cada portal está en una sola calle: es 1:n.", null],
  "i4-tres-tablas": ["Un alumno solo podría tener una asignatura.", "Una asignatura solo podría tener un alumno.", null, "Los datos del alumno se repetirían en cada asignatura."],
  "i4-dato-relacion": [null, "En Corredores hay una fila por corredor: solo cabría un dorsal.", "En Carreras hay una fila por carrera, con muchos corredores.", "Además de no caber, estaría repetido."],
  "i4-rombo": ["La entidad es el rectángulo.", null, "El atributo es el óvalo.", "Las claves ajenas aparecen al pasar a tablas, no en el diagrama."],
  "i4-cuantas": ["Falta la tabla de la relación n:m.", "Cuenta las dos relaciones 1:n, que no crean tabla.", "Cuenta las tres relaciones, y solo la n:m crea tabla.", null],
  "i4-cuantas-fk": [null, "Cuenta una por relación, pero la n:m necesita dos.", "Son solo las de las relaciones 1:n.", "Es el número de tablas, no el de claves ajenas."],
  "i4-regla": ["Con O vale cualquier número.", "Deja fuera el 0 y el 10.", null, "Solo acepta esos dos valores."],
  "i4-requerido": ["Dos socios podrían tener el mismo correo.", null, "Se podría dejar vacío.", "La regla mira un valor suelto: no sabe si se repite."],
  "i4-criterios": ["Sería así con los criterios en filas distintas.", "Ningún criterio está negado.", "Los criterios eligen filas; el orden se pone aparte.", null],
  "i4-agrupar": ["Son las ventas sin agrupar.", "Saldría una con la suma de todo, sin agrupar por nadie.", null, "Las filas de los grupos no se añaden a las ventas."],
};

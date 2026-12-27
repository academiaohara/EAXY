import { renglones, tabla4 } from "@/components/lesson/notebook/uni-inf/tema4";
import type { DoubtSection } from "@/lib/tutor/doubts";
import { duda, type TestDoubts } from "../maquinas-electricas/duda";

const en = (at: number, id: string, question: string, pasos: [string, string][], result: string): DoubtSection => ({
  at,
  doubts: [duda(id, question, pasos.map(([say, tex]) => ({ say, tex })), result)],
});

/** Tema 4. Bases de datos: «¿por qué?» de los pasos, por id de pregunta. */
export const DUDAS_TEMA_4: TestDoubts = {
  "i4-redundancia": [en(2, "i4-re-arreglo", "¿Cómo se evita?", [["Pasamos el teléfono a la tabla de clientes.", tabla4("Clientes", "*IdCliente", "Nombre", "Teléfono")], ["En el pedido guardamos solo la clave.", tabla4("Pedidos", "*IdPedido", "Fecha", "#IdCliente")]], "Así el teléfono está una sola vez.")],
  "i4-sgbd": [en(1, "i4-sg-libro", "¿Es como un documento y su editor?", [["Comparamos la base de datos con el documento.", renglones("tienda.accdb")], ["Y el gestor, con el programa que lo abre.", renglones("Access")]], "Sí: un mismo gestor maneja muchas bases de datos.")],
  "i4-pk": [en(1, "i4-pk-dos", "¿Puede haber dos claves principales?", [["Solo elegimos una por tabla.", renglones("IdCliente PK")], ["Si otro campo tampoco se repite, lo marcamos sin duplicados.", renglones("DNI: Sin duplicados")]], "Una por tabla, aunque puede estar formada por varios campos.")],
  "i4-fk": [en(2, "i4-fk-sitio", "¿Dónde se mira si existe?", [["Buscamos el valor en la clave principal de la otra tabla.", renglones("Clientes: 1, 2, 3")], ["Si no lo encontramos, no se guarda la fila.", renglones("7: no está")]], "En la tabla a la que apunta la clave.")],
  "i4-cascada": [en(2, "i4-ca-sin", "¿Y sin cascada?", [["Intentamos borrar el cliente y el gestor ve que tiene pedidos.", renglones("4 pedidos con IdCliente = 1")], ["Tendríamos que borrar antes los pedidos.", renglones("primero Pedidos; luego Clientes")]], "Sin cascada, no deja borrarlo.")],
  "i4-lado-n": [en(1, "i4-la-n", "¿Cómo sé cuál es el lado n?", [["Decimos la frase: un departamento, varios empleados.", renglones("Departamentos 1:n Empleados")], ["Ponemos la n en los que son varios.", renglones("n: Empleados")]], "El lado n es el de la palabra «varios».")],
  "i4-tipo-nm": [en(1, "i4-ti-tabla", "¿Qué tablas saldrían?", [["Escribimos las dos entidades.", renglones("Canciones; Listas")], ["Y añadimos la intermedia.", tabla4("Contenidos", "*IdContenido", "#IdCanción", "#IdLista")]], "Tres tablas.")],
  "i4-tres-tablas": [en(2, "i4-tr-pk", "¿Hace falta IdMatrícula?", [["Podemos usar como clave las dos ajenas juntas.", renglones("PK: IdAlumno + IdAsignatura")], ["Si un alumno repite asignatura, necesitamos distinguir las dos veces.", renglones("(1; 5) y (1; 5)")]], "Con una clave propia funciona siempre.")],
  "i4-dato-relacion": [en(2, "i4-da-fijo", "¿Y si llevara siempre el mismo dorsal?", [["Entonces dependería solo del corredor.", renglones("corredor 1: siempre 27")], ["Lo guardaríamos en su tabla.", tabla4("Corredores", "*IdCorredor", "Nombre", "Dorsal")]], "En ese caso iría en Corredores.")],
  "i4-rombo": [en(2, "i4-ro-tabla", "¿El rombo se convierte en tabla?", [["Si la relación es 1:n, ponemos una clave ajena.", renglones("1:n: un campo")], ["Si es n:m, creamos una tabla.", renglones("n:m: una tabla")]], "Solo cuando la relación es n:m.")],
  "i4-cuantas": [en(1, "i4-cu-1n", "¿Dónde quedan las relaciones 1:n?", [["Las guardamos como un campo más de la tabla del lado n.", renglones("IdCliente FK")], ["No creamos nada nuevo para ellas.", String.raw`2 \cdot 0 = 0`]], "En una clave ajena.")],
  "i4-cuantas-fk": [en(2, "i4-cf-lineas", "¿Para qué sirve contarlas?", [["En el esquema dibujamos una línea por cada clave ajena.", renglones("4 claves ajenas: 4 líneas")], ["Si no nos coinciden, falta algo por unir.", renglones("4 y 3: falta una línea")]], "Para repasar el dibujo antes de entregar.")],
  "i4-regla": [en(1, "i4-rg-o", "¿Por qué no vale el O?", [["Probamos un valor que no debería entrar.", renglones("50: >=0 es V")], ["Con O nos basta una verdadera.", renglones("V O F = V")]], "El 50 se guardaría.")],
  "i4-requerido": [en(2, "i4-rq-pk", "¿Y si fuera la clave principal?", [["Entonces no marcaríamos nada: ya cumple las dos cosas.", renglones("PK: ni vacía ni repetida")], ["En los demás campos tenemos que pedirlo.", renglones("Requerido; Sin duplicados")]], "La clave principal lo lleva incluido.")],
  "i4-criterios": [en(1, "i4-cr-o", "¿Cómo se pide una u otra?", [["Escribimos el segundo criterio en la fila de debajo.", renglones("Criterios: >100 en Stock", "o: <5 en Precio")], ["Ahora nos basta con cumplir una.", renglones("V O F = V")]], "En filas distintas se unen con O.")],
  "i4-agrupar": [en(1, "i4-ag-otra", "¿Y si agrupamos también por juguete?", [["Formamos un grupo por cada pareja de vendedor y juguete.", renglones("Ana, Puzle; Ana, Robot")], ["Nos saldrían más filas.", renglones("como mucho, 12")]], "Cada campo que agrupa parte los grupos en otros más pequeños.")],
};

import { py, renglones, tabla4 } from "@/components/lesson/notebook/uni-inf/tema4";
import type { Doubt, DoubtStep, ExerciseDoubts } from "../doubts";

/**
 * illi university; Fundamentos de Informática: dudas de alumno de cada ejercicio del cuaderno `inf4-ejercicios` (Tema 4,
 * Bases de datos; `ejercicios/uni-inf/BasesDatosEjercicios.tsx`). Una duda por paso, en orden: la primera va al paso 1.
 * Cómo se escriben: `docs/tutor-dudas.md`.
 */

const COURSE = "Ingeniería; Fundamentos de Informática";

/** [pregunta, pasos de la explicación (frase y cuenta), conclusión] */
type D = [string, [string, string?][], string];

const ejercicio = (index: number, slug: string, dudas: D[]): ExerciseDoubts => ({
  id: `uinf4-${slug}`,
  setId: "inf4-ejercicios",
  index,
  course: COURSE,
  sections: dudas.map(([question, pasos, result], k) => {
    const doubt: Doubt = {
      id: `uinf4-${slug}-${k + 1}`,
      question,
      steps: pasos.map(([say, tex]): DoubtStep => ({ say, ...(tex ? { tex } : {}) })),
      result: { say: result },
    };
    return { at: k + 1, doubts: [doubt] };
  }),
});

export const DUDAS_UNI_INF4: ExerciseDoubts[] = [
  ejercicio(0, "academia", [
    ["¿El precio no se repite también?", [["Miramos de qué depende: del curso, que ocupa una sola fila.", renglones("curso Inglés: 90 €, una vez")], ["Si dos cursos valen igual, guardamos dos datos distintos que coinciden.", renglones("Inglés: 90 €", "Francés: 90 €")]], "Coincidir no es lo mismo que repetir el mismo dato."],
    ["¿Por qué no usamos el teléfono como clave?", [["Pensamos si puede cambiar o faltar, y puede las dos cosas.", renglones("600 111 pasa a ser 600 999")], ["Con un número propio no tenemos ese problema.", renglones("IdProfesor: 1, 2, 3")]], "Una buena clave no cambia nunca."],
    ["¿Y si ponemos IdCurso en Profesores?", [["Ana da 3 cursos, así que necesitaríamos tres valores en una casilla.", renglones("IdCurso: 4; 7; 9")]], "No cabe: la clave ajena va en el lado n, Cursos."],
  ]),
  ejercicio(1, "filas-libros", [
    ["¿Qué miramos en cada fila?", [["Primero miramos la clave principal: ¿es nueva?", renglones("IdLibro")], ["Después buscamos la ajena en la otra tabla: ¿existe?", renglones("IdAutor en Autores: 1, 2, 3")]], "Con dos «sí», la fila se guarda."],
    ["¿No sustituye al libro 10 que ya había?", [["Al guardar una fila nueva no cambiamos las que hay.", renglones("(10; Niebla; 1) sigue igual")]], "Se rechaza la nueva y la antigua se queda."],
    ["¿Dos libros con el mismo título?", [["Comparamos solo la clave principal.", renglones("11 y 12: distintas")]], "Los demás campos pueden repetirse si no se dice lo contrario."],
    ["¿Cómo podríamos guardarla?", [["Primero añadimos el autor que falta.", renglones("Autores: (5; nombre)")], ["Después ya podemos guardar el libro.", renglones("(13; Marea; 5)")]], "Primero se rellena la tabla a la que se apunta."],
  ]),
  ejercicio(2, "borrar-cliente", [
    ["¿Por qué no deja borrarlo?", [["Si lo borramos, tres pedidos apuntarían a un cliente que no existe.", renglones("IdCliente = 1: sin dueño")]], "La integridad referencial lo impide."],
    ["¿Para qué sirve un cliente sin pedidos?", [["Lo guardamos porque sus datos interesan aunque aún no haya comprado.", renglones("(3; nombre; teléfono)")]], "En una 1:n, la n puede ser cero."],
    ["¿Es peligrosa la cascada?", [["Con una sola orden borramos cuatro filas.", String.raw`1 + 3 = 4`], ["Si queremos conservar los pedidos antiguos, no la activamos."]], "Es cómoda, pero hay que decidirla a propósito."],
  ]),
  ejercicio(3, "tipos-relacion", [
    ["¿Y si el jugador cambia de equipo?", [["Cambiamos el valor de su clave ajena.", renglones("IdEquipo: 2 pasa a 5")], ["Si quisiéramos guardar todos sus equipos anteriores, la relación sería n:m."]], "Si solo interesa el equipo actual, es 1:n."],
    ["¿Qué guardaríamos en la intermedia?", [["Ponemos las dos claves y lo que depende de las dos, como los gramos.", tabla4("Cantidades", "*IdCantidad", "#IdReceta", "#IdIngrediente", "Gramos")]], "Los gramos de harina cambian en cada receta."],
    ["¿No sería mejor una sola tabla?", [["Podríamos poner la capital como un campo del país.", tabla4("Países", "*IdPaís", "Nombre", "Capital")]], "En una 1:1 suele bastar una tabla. Se separan si la capital tiene muchos datos propios."],
    ["¿Cómo lo distingo de n:m?", [["Hacemos la segunda pregunta: un viaje, ¿cuántos autobuses?", renglones("un viaje: un autobús")]], "Si la respuesta es «uno», no es n:m."],
  ]),
  ejercicio(4, "inmobiliaria-relaciones", [
    ["¿No valdría IdInmueble como clave?", [["Pensamos en un piso alquilado dos veces: tendríamos dos periodos con el mismo inmueble.", renglones("(1; 7); (2; 7)")]], "Se repite, así que no puede ser la clave principal."],
    ["¿Cómo las reconozco?", [["Buscamos el mismo campo como clave principal de otra tabla.", renglones("IdInmueble es PK en Inmuebles")]], "Si es PK en otra tabla, aquí es FK."],
    ["¿Es una tabla intermedia?", [["Comprobamos qué une: un piso, su dueño y quien lo alquila.", renglones("3 claves ajenas")], ["Le añadimos además sus propias fechas."]], "Sí, y une tres tablas en vez de dos."],
  ]),
  ejercicio(5, "taller", [
    ["¿Y la relación 1:n no cuenta?", [["La resolvemos con un campo, no con una tabla.", renglones("IdCliente en Coches")]], "Solo las n:m añaden tablas."],
    ["¿Por qué empezamos por estas?", [["Buscamos las que no dependen de ninguna otra.", renglones("Clientes; Mecánicos")]], "Es un orden cómodo, no una obligación."],
    ["¿La matrícula podría ser la clave?", [["Vemos que no se repite y que todo coche tiene una.", renglones("Matrícula PK")], ["Con un Id propio evitamos escribir la matrícula en cada reparación."]], "Las dos opciones son correctas."],
    ["¿Por qué las horas van aquí?", [["Un mecánico repara muchos coches y dedica a cada uno un tiempo distinto; lo guardamos con la pareja.", renglones("coche 4 y mecánico 2: 3 horas")]], "Dependen del coche y del mecánico."],
    ["¿Cómo compruebo que no falta nada?", [["Contamos las claves ajenas.", renglones("IdCliente; IdCoche; IdMecánico")], ["Tenemos que ver una línea por cada una.", String.raw`3 = 3`]], "Si no coinciden, falta o sobra una línea."],
  ]),
  ejercicio(6, "colegio-infantil", [
    ["¿De dónde sale «varios alumnos»?", [["El enunciado solo limita al alumno; del profesor pensamos en la situación real.", renglones("un profesor: toda una clase")]], "Lo razonable es que un profesor tenga varios."],
    ["¿Por qué añadimos IdProfesor?", [["Pensamos en dos profesores con el mismo nombre: no podríamos distinguirlos.", renglones("Marta; Marta")]], "El propio examen dice que se pueden añadir campos."],
    ["¿Cómo limitamos la nota a A, B o C?", [["Le ponemos una regla de validación.", renglones('"A" O "B" O "C"')]], "No la pide el enunciado de diseño, pero suma indicarla."],
    ["¿Hace falta el dibujo?", [["Miramos lo que se pide: diseñar y dibujar el diagrama.", renglones("Profesores 1:n Alumnos")]], "Sí: con el 1 y la n en su sitio."],
  ]),
  ejercicio(7, "colegio-primaria", [
    ["¿Qué ha cambiado?", [["Hacemos la misma pregunta que en infantil.", renglones("un alumno: varios profesores")]], "Ahora hay varios en los dos sentidos."],
    ["¿Por qué sale la nota de Alumnos?", [["Con varios profesores tendríamos varias notas para una sola fila.", renglones("Nota: A; B; A")]], "No caben en un campo."],
    ["¿Y si solo hubiera una nota final?", [["Entonces la dejaríamos en Alumnos.", tabla4("Alumnos", "*IdAlumno", "Nombre", "Alérgico", "Nota")]], "También se acepta, si explicas que la nota es única."],
    ["¿Se puede quitar IdClase?", [["Podemos usar la pareja como clave principal.", renglones("PK: IdProfesor + IdAlumno")]], "Vale: un profesor y un alumno solo coinciden una vez."],
  ]),
  ejercicio(8, "clinica", [
    ["¿Por qué no está el cirujano en Instrumentos?", [["Buscamos una frase que los una, y no la hay.", renglones("instrumento: se usa en la intervención")]], "Se relacionan a través de la intervención."],
    ["¿Qué tipo es BancoSangre?", [["Vemos que solo admite dos respuestas.", renglones("BancoSangre: Sí/No")]], "Un campo Sí/No."],
    ["¿Una intermedia sin más datos vale?", [["Guardamos solo la pareja: qué instrumento y en qué intervención.", renglones("(1; 20; 5)")]], "Sí: el enunciado no pide nada más de cada uso."],
    ["¿Por qué van entre comillas?", [["Comparamos textos, y en una regla los escribimos entre comillas.", renglones('"Pinza"')]], "Los números van sin ellas."],
    ["¿Por qué no se unen Intervenciones e Instrumentos?", [["Esa relación ya la hemos partido en dos.", renglones("Intervenciones 1:n Usos", "Instrumentos 1:n Usos")]], "La línea directa sobraría."],
  ]),
  ejercicio(9, "ciclismo", [
    ["¿El director no es otra tabla?", [["Miramos qué se guarda de él: solo el nombre.", renglones("Director: un campo")]], "Un dato suelto es un campo."],
    ["¿IdEquipo no va en Inscripciones?", [["Lo sabemos ya por el ciclista.", renglones("IdCiclista, y de él IdEquipo")]], "Repetirlo sería redundancia."],
    ["¿Por qué el maillot no va en Equipos?", [["Leemos el enunciado: el color se elige para cada carrera.", renglones("equipo 1, carrera 3: azul", "equipo 1, carrera 4: blanco")]], "En Equipos solo cabría un color."],
    ["¿No basta con Equipaciones?", [["Un equipo no lleva a todos sus ciclistas a cada carrera, así que apuntamos quién corre.", renglones("ciclista 8, carrera 3: dorsal 41")]], "Son dos relaciones distintas, con dos tablas."],
    ["¿Es normal que Carreras tenga dos líneas?", [["Buscamos IdCarrera en las demás tablas y sale dos veces.", renglones("Equipaciones; Inscripciones")]], "Una línea por cada clave ajena que apunta a ella."],
  ]),
  ejercicio(10, "transmisiones", [
    ["¿Podrían ir los dos en una tabla Usuarios?", [["Comparamos sus datos: coinciden en parte, pero no en todo.", renglones("autor: dirección fiscal", "espectador: país")]], "Con dos tablas queda más claro y es lo que sugiere el enunciado."],
    ["¿Total no se puede contar?", [["Podríamos contar las filas de Visualizaciones.", renglones("filas con IdTransmisión = 7")], ["El enunciado pide guardarlo, así que lo ponemos."]], "Es un dato que se podría calcular, pero aquí se pide."],
    ["¿Y si alguien ve dos veces la misma?", [["Guardamos otra fila con la misma pareja.", renglones("(1; 5; 7; 20)", "(2; 5; 7; 45)")]], "Con el Id propio se puede; con la pareja como clave, no."],
    ["¿Se suscribe al autor o a la transmisión?", [["Leemos el enunciado: el autor al que se suscribe.", renglones("IdAutor")]], "Al autor: por eso la clave es IdAutor."],
    ["¿Dónde ponemos el límite del nivel?", [["Escribimos una regla de validación en Nivel.", py("1 O 2 O 3")]], "Es una propiedad del campo, no otra tabla."],
  ]),
  ejercicio(11, "concesionarios", [
    ["¿Por qué Clientes no se une con Modelos?", [["Los unimos con la compra, que además dice dónde.", renglones("cliente, modelo, concesionario")]], "Pasa por la tabla Compras."],
    ["¿Un modelo es un coche concreto?", [["Aquí guardamos tipos de coche, no coches con matrícula.", renglones("modelo X: 12 unidades")]], "Es el modelo del catálogo."],
    ["¿Las unidades no van en Modelos?", [["Cada concesionario tiene una cantidad distinta del mismo modelo, así que necesitamos las dos claves.", renglones("modelo 3, concesionario 1: 4", "modelo 3, concesionario 2: 9")]], "Dependen del modelo y del concesionario."],
    ["¿Puedo usar Existencias en vez de dos claves?", [["Podríamos guardar IdExistencia, que ya dice el modelo y el concesionario.", tabla4("Compras", "*IdCompra", "#IdCliente", "#IdExistencia")]], "Es otra solución correcta, si se indica."],
    ["¿Por qué son seis líneas?", [["Contamos las claves ajenas de cada tabla.", String.raw`1 + 2 + 3 = 6`]], "Modelos tiene una; Existencias, dos; Compras, tres."],
  ]),
  ejercicio(12, "galeria", [
    ["¿Uso el DNI como clave?", [["Podemos hacerlo si es obligatorio.", tabla4("Visitantes", "*DNI", "Nombre", "Edad")], ["Con un Id propio evitamos repetir el DNI en Billetes y en Comentarios."]], "Las dos opciones valen."],
    ["¿Y si una obra la hacen dos artistas?", [["El enunciado lo descarta: seguimos lo que dice.", renglones("una obra: un artista")]], "Con varios sería n:m, y haría falta otra tabla."],
    ["¿Se guardan aquí las fechas?", [["Las fechas son de la exposición entera, así que las dejamos en su tabla.", renglones("Exposiciones: Inicio; Fin")]], "Son iguales para todas sus obras."],
    ["¿El billete es entidad o relación?", [["Podemos verlo de las dos formas y sale la misma tabla.", renglones("IdVisitante; IdExposición")]], "Lo que importa es que lleve las dos claves ajenas."],
    ["¿Varios comentarios de la misma persona?", [["Con el Id propio guardamos los que haga falta.", renglones("(1; texto; 4; 9)", "(2; texto; 4; 9)")]], "Por eso conviene IdComentario."],
    ["¿Cómo dibujo siete tablas sin líneas cruzadas?", [["Colocamos cada intermedia entre las dos tablas que une.", renglones("Obras, Expuestas, Exposiciones")]], "Las tablas con más relaciones, en el centro."],
  ]),
  ejercicio(13, "regla-descuento", [
    ["¿Y si el O fuera antes?", [["Leeríamos la regla de otra forma.", py(">=5 Y (<20 O 50)")], ["Probamos el 50: también saldría verdadero, pero cambia el sentido."]], "Sin paréntesis, manda el Y."],
    ["¿Qué significa el 50 solo?", [["Lo leemos como «igual a 50».", renglones("50 es lo mismo que =50")]], "En una regla, un valor suelto se compara con igual."],
    ["¿Cómo cambiaría para aceptar el 20?", [["Añadimos el igual.", py(">=5 Y <=20 O 50")]], "El igual incluye el extremo."],
  ]),
  ejercicio(14, "inmobiliaria-campos", [
    ["¿Sirve >=1 Y <=3?", [["Probamos con enteros y nos da los mismos valores.", renglones("1, 2, 3")]], "Sí, si el tamaño del campo es entero: con decimales entraría el 1.5."],
    ["¿No vale Número con dos decimales?", [["Guardaríamos bien la cantidad, pero no veríamos el símbolo.", renglones("650.00 frente a 650.00 €")]], "El enunciado pide que se refleje que son euros."],
    ["¿Por qué entero largo?", [["Comparamos el tamaño: un entero normal llega solo a 32767, así que no nos sirve.", renglones("49999999 no cabe")]], "Entero largo llega a más de dos mil millones."],
    ["¿Sería mejor hacerlo clave principal?", [["Ya tenemos otra clave en la tabla.", renglones("IdArrendatario PK")]], "Solo puede haber una; en el DNI se marcan las dos propiedades."],
    ["¿Hay que comprobar que tenga justo 11?", [["Con el tamaño ponemos el máximo.", renglones("tamaño: 11")], ["Para exigir los 11 podemos usar una máscara de entrada.", renglones("AAAAAAAAAAA")]], "El tamaño limita por arriba; la máscara, exactamente."],
    ["¿Cuánto cabe en Texto corto?", [["Tenemos como mucho 255 caracteres.", renglones("Texto corto: hasta 255")]], "Para textos sin límite fijo, Texto largo."],
  ]),
  ejercicio(15, "consulta-stock", [
    ["¿Hacen falta otras tablas?", [["Buscamos los campos, y los dos están en Juguetes.", renglones("Nombre; Stock")]], "Con una tabla basta."],
    ["¿Puedo usar Entre 100 Y 200?", [["Entre incluye los dos extremos, así que nos entraría el 100.", renglones("Entre 100 Y 200: de 100 a 200")]], "Aquí no: el enunciado dice mayor que cien."],
    ["¿Por qué no quitamos el campo Stock?", [["Lo necesitamos para poder escribir el criterio.", renglones("Stock: >100 Y <=200")]], "Se queda, pero sin mostrarse."],
  ]),
  ejercicio(16, "consulta-ventas", [
    ["¿Por qué ponemos el nombre de la tabla delante?", [["Hay dos campos que se llaman igual y tenemos que distinguirlos.", renglones("Vendedores.Nombre", "Juguetes.Nombre")]], "Tabla, punto y campo."],
    ["¿Qué son las almohadillas?", [["Con ellas indicamos que es una fecha.", renglones("#26/12/2020#")], ["Las comillas las dejamos para los textos.", renglones('"LEGO City"')]], "Access las suele poner solo."],
    ["¿La fecha se aplica también al 600?", [["En la segunda fila solo escribimos la cantidad.", renglones("fila 1: cantidad Y fecha", "fila 2: cantidad")]], "No: cada fila es una condición completa."],
    ["¿Qué es ascendente en una fecha?", [["Ordenamos de menor a mayor: primero la más antigua.", renglones("27/12/2020; 03/01/2021")]], "De la más antigua a la más reciente."],
    ["¿No se puede quitar la repetición en la consulta?", [["En la consulta escribimos una fila por venta, con todos sus campos.", renglones("Ana; Puzle; 300", "Ana; Robot; 650")]], "Eso lo resuelve el informe, al agrupar."],
  ]),
  ejercicio(17, "consulta-suma", [
    ["¿Hace falta la tabla Vendedores?", [["En Ventas solo tenemos el número del vendedor.", renglones("IdVendedor: 2")]], "Sí, para que salga su nombre."],
    ["¿Dónde están los totales?", [["En el diseño de la consulta pulsamos el botón Totales y aparece una fila nueva.", renglones("Total: Agrupar por")]], "La fila Total, entre Tabla y Orden."],
    ["¿Y si quisiéramos el número de ventas?", [["Cambiaríamos la operación.", renglones("Total de Cantidad: Cuenta")]], "Cuenta dice cuántas filas hay; Suma, cuánto suman."],
    ["¿Qué pasa si dejamos Agrupar por?", [["Con un solo juguete agrupamos igual y sale el mismo resultado, con una columna de más.", renglones("Ana; LEGO City; 45")]], "Funciona, pero Dónde es lo más limpio."],
  ]),
  ejercicio(18, "consulta-mano", [
    ["¿Por qué filtramos antes de sumar?", [["La condición es de cada préstamo, no de la suma, así que la aplicamos primero.", renglones("10 > 5 sí; 4 > 5 no")]], "Primero se eligen las filas y después se agrupan."],
    ["¿Cómo sabemos que el 1 es Eva?", [["Buscamos el 1 en la clave principal de Socios.", renglones("(1; Eva)")]], "Es seguir la clave ajena."],
    ["¿Y si un socio no tuviera préstamos largos?", [["No formaríamos ningún grupo para él."], ["Entonces no lo veríamos en el resultado."]], "No sale, ni siquiera con un 0."],
  ]),
];

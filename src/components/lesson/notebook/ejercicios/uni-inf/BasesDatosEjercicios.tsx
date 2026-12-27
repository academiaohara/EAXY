"use client";

import type { ReactNode } from "react";
import { CAL } from "../../uni-calc/dibujo";
import { Esquema, type RelacionBD, type TablaBD } from "../../uni-inf/bd";
import { py, renglones, tabla4, tablas4 } from "../../uni-inf/tema4";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Fundamentos de Informática; Tema 4 Bases de datos: ejercicios agrupados por tipo de pregunta de examen. Los
 * que llevan `source` son de exámenes reales, sin decir de dónde. Dudas en `src/lib/tutor/dudas/uni-inf4.ts`.
 */

const s = (tex: string, say: string): ExerciseStep => ({ tex, say });
/** Último paso de un problema de diseño: las relaciones y, al lado, el esquema dibujado. */
const esquema = (say: string, ...relaciones: string[]): ExerciseStep => ({ tex: renglones(...relaciones), say, fig: { from: 0 } });

const TABLAS = "Tablas y claves";
const RELACIONES = "Tipo de relación";
const DISENO = "Diseñar la base de datos";
const REGLAS = "Tipos y reglas de validación";
const CONSULTAS = "Consultas";
const EXAMEN = "Examen final";
const LAB = "Examen de laboratorio";

export const EXERCISES: ExerciseSpec[] = [
  // ── Tablas y claves ─────────────────────────────────────────────────────
  {
    title: "La academia que repite teléfonos",
    level: "basico",
    lesson: 1,
    kind: TABLAS,
    statement: "Una academia guarda en una sola tabla: curso, precio del curso, profesor y teléfono del profesor. Un profesor da varios cursos y cada curso lo da un solo profesor. ¿Qué dato se repite? Reparte los campos en dos tablas, con sus claves.",
    steps: [
      s(renglones("Ana da 3 cursos: su teléfono, 3 veces"), "Buscamos lo que se repite: el nombre y el teléfono del profesor, en cada uno de sus cursos."),
      s(tablas4(["Profesores", "*IdProfesor", "Nombre", "Teléfono"]), "Sacamos al profesor a su propia tabla y le ponemos una clave principal."),
      s(tablas4(["Cursos", "*IdCurso", "Nombre", "Precio", "#IdProfesor"]), "Dejamos en Cursos lo que es del curso y, en vez de los datos del profesor, su clave."),
    ],
    answer: "Se repiten los datos del profesor; dos tablas unidas por IdProfesor",
  },
  {
    title: "¿Qué filas no se guardan?",
    level: "basico",
    lesson: 2,
    kind: TABLAS,
    statement: "En Autores hay tres filas, con IdAutor 1, 2 y 3. En Libros (IdLibro PK; Título; IdAutor FK) se guardan por orden: (10; «Niebla»; 1), (11; «Nada»; 2), (10; «Tormenta»; 3), (12; «Nada»; 2) y (13; «Marea»; 5). ¿Cuáles rechaza el gestor?",
    steps: [
      s(renglones("(10; Niebla; 1)  sí", "(11; Nada; 2)  sí"), "Guardamos las dos primeras: sus claves son nuevas y los autores 1 y 2 existen."),
      s(renglones("(10; Tormenta; 3)  no"), "Rechazamos la tercera: la clave principal 10 ya está usada."),
      s(renglones("(12; Nada; 2)  sí"), "Guardamos la cuarta: el título y el autor se repiten, pero la clave no."),
      s(renglones("(13; Marea; 5)  no"), "Rechazamos la quinta: no hay ningún autor 5."),
    ],
    answer: "La tercera, por clave repetida, y la quinta, porque el autor no existe",
  },
  {
    title: "Borrar un cliente que tiene pedidos",
    level: "medio",
    lesson: 2,
    kind: TABLAS,
    statement: "Clientes tiene las filas 1, 2 y 3. Pedidos tiene cinco filas, con IdCliente 1, 1, 2, 1 y 2. La relación exige integridad referencial. ¿Qué ocurre al borrar el cliente 1? ¿Y el 3? ¿Cuántas filas quedan en Pedidos si el borrado del cliente 1 es en cascada?",
    steps: [
      s(renglones("cliente 1: 3 pedidos"), "Contamos los pedidos del cliente 1. Sin cascada, el gestor no deja borrarlo."),
      s(renglones("cliente 3: 0 pedidos"), "Miramos el cliente 3: nadie apunta a él, así que se borra sin problema."),
      s(String.raw`5 - 3 = 2`, "Con el borrado en cascada desaparecen el cliente 1 y sus tres pedidos."),
    ],
    answer: "El 1 no se puede borrar y el 3, sí; en cascada quedan 2 pedidos",
  },
  // ── Tipo de relación ────────────────────────────────────────────────────
  {
    title: "¿1:1, 1:n o n:m?",
    level: "basico",
    lesson: 3,
    kind: RELACIONES,
    statement: "Di el tipo de cada relación y qué hay que añadir: a) equipo y jugador, si cada jugador está en un equipo; b) receta e ingrediente; c) país y capital; d) autobús y viaje, si cada viaje se hace en un autobús.",
    steps: [
      s(renglones("Equipos 1:n Jugadores"), "a) Un equipo tiene varios jugadores y un jugador, un equipo: IdEquipo va en Jugadores."),
      s(renglones("Recetas n:m Ingredientes"), "b) Una receta lleva varios ingredientes y un ingrediente está en varias recetas: hace falta una tabla intermedia."),
      s(renglones("Países 1:1 Capitales"), "c) Un país tiene una capital y una capital es de un país: basta la clave de una en la otra."),
      s(renglones("Autobuses 1:n Viajes"), "d) Un autobús hace varios viajes y cada viaje usa uno: IdAutobús va en Viajes."),
    ],
    answer: "a) 1:n; b) n:m; c) 1:1; d) 1:n",
  },
  {
    title: "Las relaciones de una inmobiliaria",
    level: "medio",
    lesson: 3,
    kind: RELACIONES,
    source: LAB,
    statement: "Una base de datos de alquileres tiene las tablas Inmuebles, Arrendatarios, Arrendadores y Periodos. Cada periodo es un contrato: guarda IdPeriodo, IdInmueble, IdArrendador, IdArrendatario, la fecha de contrato y la de caducidad. Indica las claves de Periodos y las relaciones que hay que crear.",
    steps: [
      s(renglones("IdPeriodo: PK"), "Buscamos la clave principal de Periodos: es el campo que identifica cada contrato."),
      s(renglones("IdInmueble, IdArrendador, IdArrendatario: FK"), "Buscamos las ajenas: son los campos que son clave principal en otra tabla."),
      esquema("Unimos cada clave ajena con su tabla. La n va en Periodos: un mismo piso se alquila varias veces.", "Inmuebles 1:n Periodos", "Arrendadores 1:n Periodos", "Arrendatarios 1:n Periodos"),
    ],
    answer: "Una clave principal, tres ajenas y tres relaciones 1:n hacia Periodos",
  },
  // ── Diseñar la base de datos ────────────────────────────────────────────
  {
    title: "Del diagrama del taller a las tablas",
    level: "basico",
    lesson: 5,
    kind: DISENO,
    statement: "Un diagrama E-R tiene tres entidades: Clientes (nombre), Coches (matrícula) y Mecánicos (nombre). «Tiene» une Clientes y Coches, 1:n. «Repara» une Coches y Mecánicos, n:m, y lleva el atributo horas. Pásalo a tablas.",
    steps: [
      s(renglones("3 entidades + 1 relación n:m = 4 tablas"), "Contamos las tablas que van a salir."),
      s(tablas4(["Clientes", "*IdCliente", "Nombre"], ["Mecánicos", "*IdMecánico", "Nombre"]), "Escribimos las entidades que no guardan ninguna clave ajena."),
      s(tabla4("Coches", "*IdCoche", "Matrícula", "#IdCliente"), "Resolvemos la 1:n: la clave del cliente va en Coches, el lado n."),
      s(tabla4("Reparaciones", "*IdReparación", "#IdCoche", "#IdMecánico", "Horas"), "Resolvemos la n:m con una tabla nueva, que se lleva el atributo del rombo."),
      esquema("Dibujamos el esquema: tres claves ajenas, tres líneas.", "Clientes 1:n Coches", "Coches 1:n Reparaciones", "Mecánicos 1:n Reparaciones"),
    ],
    answer: "Cuatro tablas y tres relaciones 1:n",
  },
  {
    title: "Un colegio: infantil",
    level: "basico",
    lesson: 3,
    kind: DISENO,
    source: EXAMEN,
    statement: "Se quiere guardar información de un colegio. De los profesores: nombre y sueldo. De los alumnos: nombre, si es o no alérgico y la nota final que le pone el profesor (A, B o C). Diseña la base de datos para los alumnos de infantil, donde cada alumno solo puede tener un profesor.",
    steps: [
      s(renglones("un profesor: varios alumnos", "un alumno: un profesor"), "Leemos la relación en los dos sentidos: es 1:n."),
      s(tabla4("Profesores", "*IdProfesor", "Nombre", "Sueldo"), "Escribimos el lado 1, con una clave principal añadida."),
      s(tabla4("Alumnos", "*IdAlumno", "Nombre", "Alérgico", "Nota", "#IdProfesor"), "Escribimos el lado n y le añadimos la clave del profesor. La nota va aquí: cada alumno tiene una."),
      esquema("Dibujamos las dos tablas y su relación.", "Profesores 1:n Alumnos"),
    ],
    answer: "Dos tablas; IdProfesor es clave ajena en Alumnos",
  },
  {
    title: "Un colegio: primaria",
    level: "medio",
    lesson: 4,
    kind: DISENO,
    source: EXAMEN,
    statement: "En el mismo colegio, con los mismos datos (profesores: nombre y sueldo; alumnos: nombre, si es alérgico y la nota final, A, B o C, que pone el profesor), diseña la base de datos para los alumnos de primaria, donde cada alumno tiene varios profesores.",
    steps: [
      s(renglones("un profesor: varios alumnos", "un alumno: varios profesores"), "Leemos la relación en los dos sentidos: ahora es n:m."),
      s(tablas4(["Profesores", "*IdProfesor", "Nombre", "Sueldo"], ["Alumnos", "*IdAlumno", "Nombre", "Alérgico"]), "Escribimos las dos tablas, sin claves ajenas y sin la nota."),
      s(tabla4("Clases", "*IdClase", "#IdProfesor", "#IdAlumno", "Nota"), "Creamos la tabla intermedia. La nota pasa a ella: cada profesor pone la suya a cada alumno."),
      esquema("Dibujamos las tres tablas: la n:m queda en dos relaciones 1:n.", "Profesores 1:n Clases", "Alumnos 1:n Clases"),
    ],
    answer: "Tres tablas; Clases guarda las dos claves ajenas y la nota",
  },
  {
    title: "Cirujanos, intervenciones e instrumental",
    level: "medio",
    lesson: 8,
    kind: DISENO,
    source: EXAMEN,
    statement: "Una clínica guarda: de los cirujanos, nombre y teléfono; de las intervenciones, nombre, cirujano que la realiza, duración en minutos y si hay que avisar al banco de sangre; del instrumental, nombre y tipo, que solo puede ser retractor, pinza, tijera o bisturí. Un cirujano puede realizar varias intervenciones. Un instrumento puede usarse en varias intervenciones y una intervención puede usar varios instrumentos. Diseña la base de datos.",
    steps: [
      s(tablas4(["Cirujanos", "*IdCirujano", "Nombre", "Teléfono"], ["Instrumentos", "*IdInstrumento", "Nombre", "Tipo"]), "Escribimos las dos entidades que no guardan claves de otras."),
      s(tabla4("Intervenciones", "*IdIntervención", "Nombre", "Duración", "BancoSangre", "#IdCirujano"), "Resolvemos la 1:n: cada intervención guarda la clave de su cirujano. BancoSangre es un campo Sí/No."),
      s(tabla4("Usos", "*IdUso", "#IdIntervención", "#IdInstrumento"), "Resolvemos la n:m entre intervenciones e instrumentos con una tabla intermedia."),
      s(renglones('Tipo: "Retractor" O "Pinza"', '  O "Tijera" O "Bisturí"'), "Limitamos el tipo de instrumento con una regla de validación."),
      esquema("Dibujamos el esquema: tres claves ajenas, tres líneas.", "Cirujanos 1:n Intervenciones", "Intervenciones 1:n Usos", "Instrumentos 1:n Usos"),
    ],
    answer: "Cuatro tablas: tres entidades y Usos, la intermedia",
  },
  {
    title: "Equipos ciclistas y carreras",
    level: "reto",
    lesson: 8,
    kind: DISENO,
    source: EXAMEN,
    statement: "De los ciclistas interesa su nombre, fecha de nacimiento y país; de los equipos, nombre, dirección y director; de las carreras, nombre, número de etapas, lugar y fecha de inicio. Un equipo tiene varios ciclistas, y cada ciclista corre en uno solo. Un equipo participa en varias carreras y en cada carrera hay varios equipos, cada uno con el color de maillot elegido para esa carrera. Un ciclista participa en varias carreras, y en cada carrera corren varios ciclistas con su dorsal. Diseña la base de datos.",
    steps: [
      s(tablas4(["Equipos", "*IdEquipo", "Nombre", "Dirección", "Director"], ["Carreras", "*IdCarrera", "Nombre", "Etapas", "Lugar", "Fecha"]), "Escribimos las entidades que no guardan claves de otras."),
      s(tabla4("Ciclistas", "*IdCiclista", "Nombre", "Nacimiento", "País", "#IdEquipo"), "Resolvemos la 1:n: cada ciclista guarda la clave de su equipo."),
      s(tabla4("Equipaciones", "*IdEquipación", "#IdEquipo", "#IdCarrera", "Maillot"), "Resolvemos la primera n:m, equipos y carreras. El maillot cambia con el equipo y con la carrera: va aquí."),
      s(tabla4("Inscripciones", "*IdInscripción", "#IdCiclista", "#IdCarrera", "Dorsal"), "Resolvemos la segunda n:m, ciclistas y carreras. El dorsal cambia en cada carrera: va aquí."),
      esquema("Dibujamos el esquema: cinco claves ajenas, cinco líneas.", "Equipos 1:n Ciclistas", "Equipos 1:n Equipaciones", "Carreras 1:n Equipaciones", "Ciclistas 1:n Inscripciones", "Carreras 1:n Inscripciones"),
    ],
    answer: "Cinco tablas: tres entidades, Equipaciones e Inscripciones",
  },
  {
    title: "Una plataforma de transmisiones en directo",
    level: "reto",
    lesson: 8,
    kind: DISENO,
    source: EXAMEN,
    statement: "De cada transmisión se guarda su duración, título y número total de espectadores; de cada autor, nick, contraseña, dirección fiscal y edad; de cada espectador, nick, contraseña, edad y país. Un autor tiene varias transmisiones. Una transmisión la ven varios espectadores y un espectador ve varias; se guarda cuánto tiempo la ha visto. Un espectador se suscribe a varios autores y un autor tiene varios suscriptores; cada suscripción es de nivel 1, 2 o 3. Diseña la base de datos.",
    steps: [
      s(tablas4(["Autores", "*IdAutor", "Nick", "Contraseña", "Dirección", "Edad"], ["Espectadores", "*IdEspectador", "Nick", "Contraseña", "Edad", "País"]), "Escribimos las dos entidades que no guardan claves de otras."),
      s(tabla4("Transmisiones", "*IdTransmisión", "Título", "Duración", "Total", "#IdAutor"), "Resolvemos la 1:n: cada transmisión guarda la clave de su autor. En Total va el número de espectadores."),
      s(tabla4("Visualizaciones", "*IdVisualización", "#IdEspectador", "#IdTransmisión", "Tiempo"), "Resolvemos la n:m entre espectadores y transmisiones, con el tiempo que la ha visto."),
      s(tabla4("Suscripciones", "*IdSuscripción", "#IdEspectador", "#IdAutor", "Nivel"), "Resolvemos la n:m entre espectadores y autores, con el nivel."),
      esquema("Dibujamos el esquema: cinco claves ajenas, cinco líneas.", "Autores 1:n Transmisiones", "Transmisiones 1:n Visualizaciones", "Espectadores 1:n Visualizaciones", "Autores 1:n Suscripciones", "Espectadores 1:n Suscripciones"),
    ],
    answer: "Cinco tablas: tres entidades, Visualizaciones y Suscripciones",
  },
  {
    title: "Coches y concesionarios",
    level: "reto",
    lesson: 8,
    kind: DISENO,
    source: EXAMEN,
    statement: "De los fabricantes se guarda el nombre y el país; de los modelos, nombre, gama y tipo; de los concesionarios, nombre, dirección y si vende por internet; de los clientes, nombre, DNI y dirección. Un fabricante tiene varios modelos. Un modelo se vende en varios concesionarios y un concesionario vende varios modelos: interesa cuántas unidades tiene de cada uno. En una compra, un cliente adquiere una unidad de un modelo en un concesionario; puede comprar varias veces. Diseña la base de datos, con claves y relaciones.",
    steps: [
      s(tablas4(["Fabricantes", "*IdFabricante", "Nombre", "País"], ["Concesionarios", "*IdConcesionario", "Nombre", "Dirección", "Internet"], ["Clientes", "*IdCliente", "Nombre", "DNI", "Dirección"]), "Escribimos las entidades que no guardan claves de otras. Internet es un campo Sí/No."),
      s(tabla4("Modelos", "*IdModelo", "Nombre", "Gama", "Tipo", "#IdFabricante"), "Resolvemos la 1:n: cada modelo guarda la clave de su fabricante."),
      s(tabla4("Existencias", "*IdExistencia", "#IdModelo", "#IdConcesionario", "Unidades"), "Resolvemos la n:m entre modelos y concesionarios, con las unidades que hay."),
      s(tabla4("Compras", "*IdCompra", "#IdCliente", "#IdModelo", "#IdConcesionario"), "La compra une tres cosas a la vez: quién, qué y dónde. Ponemos tres claves ajenas."),
      esquema("Dibujamos el esquema: seis claves ajenas, seis líneas.", "Fabricantes 1:n Modelos", "Modelos 1:n Existencias", "Concesionarios 1:n Existencias", "Clientes 1:n Compras", "Modelos 1:n Compras", "Concesionarios 1:n Compras"),
    ],
    answer: "Seis tablas: cuatro entidades, Existencias y Compras",
  },
  {
    title: "Una galería de arte",
    level: "reto",
    lesson: 8,
    kind: DISENO,
    source: EXAMEN,
    statement: "Una galería guarda: obras (título, año, técnica), artistas (nombre, nacionalidad, fecha de nacimiento), exposiciones (nombre, fecha de inicio, fecha de fin) y visitantes (DNI, nombre, edad). Cada obra es de un solo artista, que crea varias. Una obra está en varias exposiciones y cada exposición tiene varias obras. Un visitante compra billetes: cada billete es de un visitante y de una exposición, para una fecha y con un precio. Un visitante deja comentarios, que son textos, sobre varias obras, y una obra recibe varios. Diseña la base de datos.",
    steps: [
      s(tablas4(["Artistas", "*IdArtista", "Nombre", "Nacionalidad", "Nacimiento"], ["Exposiciones", "*IdExposición", "Nombre", "Inicio", "Fin"], ["Visitantes", "*IdVisitante", "DNI", "Nombre", "Edad"]), "Escribimos las entidades que no guardan claves de otras."),
      s(tabla4("Obras", "*IdObra", "Título", "Año", "Técnica", "#IdArtista"), "Resolvemos la 1:n: cada obra guarda la clave de su artista."),
      s(tabla4("Expuestas", "*IdExpuesta", "#IdObra", "#IdExposición"), "Resolvemos la n:m entre obras y exposiciones. No lleva más datos."),
      s(tabla4("Billetes", "*IdBillete", "Fecha", "Precio", "#IdVisitante", "#IdExposición"), "El billete une a un visitante con una exposición: es la tabla intermedia de esa n:m."),
      s(tabla4("Comentarios", "*IdComentario", "Texto", "#IdVisitante", "#IdObra"), "Resolvemos la n:m entre visitantes y obras, con el texto del comentario."),
      esquema("Dibujamos el esquema: siete claves ajenas, siete líneas.", "Artistas 1:n Obras", "Obras 1:n Expuestas", "Exposiciones 1:n Expuestas", "Visitantes 1:n Billetes", "Exposiciones 1:n Billetes", "Visitantes 1:n Comentarios", "Obras 1:n Comentarios"),
    ],
    answer: "Siete tablas: cuatro entidades, Expuestas, Billetes y Comentarios",
  },
  // ── Tipos y reglas de validación ────────────────────────────────────────
  {
    title: "¿Qué valores acepta esta regla?",
    level: "basico",
    lesson: 6,
    kind: REGLAS,
    statement: "Un campo Descuento, de tipo Número, tiene la regla de validación «>=5 Y <20 O 50». Di si se guardan estos valores: 5, 20, 35 y 50.",
    steps: [
      s(py("(>=5 Y <20) O 50"), "Recordamos la prioridad: Y se evalúa antes que O, igual que en Python."),
      s(renglones("5: V O F = V", "20: F O F = F"), "Probamos los extremos del intervalo: el 5 entra, por el igual; el 20, no."),
      s(renglones("35: F O F = F", "50: F O V = V"), "Probamos los otros dos: el 50 no está en el intervalo, pero cumple la segunda parte."),
    ],
    answer: "Se guardan el 5 y el 50; el 20 y el 35, no",
  },
  {
    title: "Los campos de la inmobiliaria",
    level: "medio",
    lesson: 6,
    kind: REGLAS,
    source: LAB,
    statement: "En la base de datos de una inmobiliaria: la tipología es 1, 2 o 3 (piso, vivienda unifamiliar u otros), con un aviso si hay error; el precio del alquiler es en euros; el DNI, sin letra, es un número entre 9 millones y 50 millones, ambos exclusive, imprescindible y sin repeticiones; el IBAN tiene 11 caracteres, letras y dígitos, también imprescindible y sin repeticiones; la descripción es un texto de extensión no acotada. Da el tipo de dato y las restricciones de cada campo.",
    steps: [
      s(renglones("Tipología: Número", "  regla: 1 O 2 O 3", "  texto: «Escribe 1, 2 o 3»"), "Ponemos una regla con los tres valores y, en el texto de validación, el aviso."),
      s(renglones("Precio: Moneda, en euros"), "Elegimos Moneda: el enunciado pide que se vea que es dinero."),
      s(renglones("DNI: Número (entero largo)", "  regla: >9000000 Y <50000000"), "Escribimos la regla sin igual, porque los extremos son exclusive."),
      s(renglones("DNI: Requerido Sí", "  Indexado Sí (Sin duplicados)"), "Traducimos «imprescindible» por Requerido y «sin repeticiones» por Sin duplicados."),
      s(renglones("IBAN: Texto corto, tamaño 11", "  Requerido Sí", "  Indexado Sí (Sin duplicados)"), "Usamos texto, porque lleva letras, y limitamos el tamaño a 11."),
      s(renglones("Descripción: Texto largo"), "Elegimos Texto largo: no tiene un límite fijo de caracteres."),
    ],
    answer: "Número, Moneda, Número, Texto corto y Texto largo, con sus reglas",
  },
  // ── Consultas ───────────────────────────────────────────────────────────
  {
    title: "Juguetes con el stock entre dos valores",
    level: "basico",
    lesson: 7,
    kind: CONSULTAS,
    source: LAB,
    statement: "En la tabla Juguetes (IdJuguete; Nombre; Stock), construye la consulta que da los nombres de los juguetes con un stock mayor que cien y menor o igual que doscientos.",
    steps: [
      s(renglones("tabla: Juguetes", "campos: Nombre; Stock"), "Elegimos los campos: el que se pide y el de la condición."),
      s(renglones("Criterios de Stock: >100 Y <=200"), "Escribimos el intervalo en una sola casilla, debajo de Stock."),
      s(renglones("Mostrar: Nombre Sí; Stock No"), "Quitamos la marca de Mostrar en Stock: solo se piden los nombres."),
    ],
    answer: "Nombre visible y, en Stock, >100 Y <=200",
  },
  {
    title: "Ventas con dos condiciones, y su informe",
    level: "reto",
    lesson: 7,
    kind: CONSULTAS,
    source: LAB,
    statement: "Con las tablas Vendedores (IdVendedor; Nombre), Juguetes (IdJuguete; Nombre; Stock) y Ventas (IdVenta; Cantidad; Fecha; IdVendedor; IdJuguete), saca los nombres de vendedores y juguetes de las ventas con una cantidad mayor que 200 y menor que 500 y con fecha posterior al 26/12/2020; o bien con una cantidad mayor o igual que 600. Se ven todos los campos usados, por fecha ascendente. Después, haz un informe en el que no se repita el nombre del vendedor.",
    steps: [
      s(renglones("Vendedores.Nombre; Juguetes.Nombre", "Ventas.Cantidad; Ventas.Fecha"), "Elegimos los campos. Vienen de tres tablas, unidas por sus claves."),
      s(renglones("Criterios de Cantidad: >200 Y <500", "Criterios de Fecha: >#26/12/2020#"), "Escribimos las dos primeras condiciones en la misma fila, porque se piden a la vez."),
      s(renglones("fila «o» de Cantidad: >=600"), "Escribimos la tercera en la fila de debajo, por el «o bien»."),
      s(renglones("Orden de Fecha: Ascendente", "Mostrar: los cuatro campos"), "Ponemos el orden y dejamos todo visible."),
      s(renglones("informe agrupado por vendedor"), "Creamos el informe sobre la consulta y agrupamos por el nombre del vendedor: sale una vez, con sus ventas debajo."),
    ],
    answer: "Dos filas de criterios, orden por fecha e informe agrupado por vendedor",
  },
  {
    title: "Cuánto ha vendido cada uno de un juguete",
    level: "medio",
    lesson: 7,
    kind: CONSULTAS,
    source: LAB,
    statement: "Con las tablas Vendedores (IdVendedor; Nombre), Juguetes (IdJuguete; Nombre) y Ventas (IdVenta; Cantidad; IdVendedor; IdJuguete), construye la consulta que da, para cada vendedor, la suma de las cantidades vendidas del juguete «LEGO City».",
    steps: [
      s(renglones("Vendedores.Nombre; Ventas.Cantidad", "Juguetes.Nombre"), "Elegimos los campos: el del grupo, el que se suma y el de la condición."),
      s(renglones("Total de Vendedores.Nombre: Agrupar por"), "Activamos los totales. «Para cada vendedor» es agrupar por vendedor."),
      s(renglones("Total de Cantidad: Suma"), "Elegimos Suma en la cantidad."),
      s(renglones("Total de Juguetes.Nombre: Dónde", 'Criterios: "LEGO City"'), "Filtramos el juguete. Con Dónde se usa como condición y no forma grupos."),
    ],
    answer: "Agrupar por vendedor, sumar la cantidad y filtrar por «LEGO City»",
  },
  {
    title: "Resolver una consulta a mano",
    level: "medio",
    lesson: 7,
    kind: CONSULTAS,
    statement: "Socios tiene (1; Eva), (2; Raúl) y (3; Inés). Préstamos (IdSocio; Días) tiene (1; 10), (2; 4), (1; 7), (3; 15), (2; 12) y (1; 3). ¿Qué sale en la consulta «para cada socio, su nombre y la suma de los días de sus préstamos de más de 5 días»?",
    steps: [
      s(renglones("(1; 10); (1; 7); (3; 15); (2; 12)"), "Filtramos primero: quitamos los préstamos de 4 y de 3 días."),
      s(renglones("Eva: 10; 7", "Raúl: 12", "Inés: 15"), "Seguimos cada clave ajena hasta su nombre y agrupamos por socio."),
      s(renglones("Eva: 10 + 7 = 17", "Raúl: 12", "Inés: 15"), "Sumamos los días de cada grupo: sale una fila por socio."),
    ],
    answer: "(Eva; 17), (Raúl; 12) e (Inés; 15)",
  },
];

/** Lienzo de los esquemas: el del marco normal es 480 × 320; los de muchas tablas usan uno mayor. */
function Lienzo({ label, w = 480, h = 320, children }: { label: string; w?: number; h?: number; children: ReactNode }) {
  return (
    <svg className="nb-graph" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

/** Relación 1:n entre las tablas `t1` (lado 1) y `t2` (lado n) de la lista. */
const una = (t1: number, t2: number, extra: Partial<RelacionBD> = {}): RelacionBD => ({ t1, t2, v1: "1", v2: "n", ...extra });

const figura = (label: string, tablas: TablaBD[], relaciones: RelacionBD[], medida: { w?: number; h?: number; rh?: number; size?: number; r?: number } = {}): ExerciseFigure =>
  function EsquemaFig() {
    const { w, h, rh = 24, size = 17, r = 11 } = medida;
    return (
      <Lienzo label={label} w={w} h={h}>
        <Esquema tablas={tablas} relaciones={relaciones} rh={rh} size={size} r={r} />
      </Lienzo>
    );
  };

const GRANDE = { w: 552, h: 372, rh: 21, size: 16, r: 10 };
const M = CAL.p; // color de las tablas intermedias

const FIGURAS: Record<string, ExerciseFigure> = {
  "Las relaciones de una inmobiliaria": figura(
    "Periodos unida a Inmuebles, Arrendatarios y Arrendadores",
    [
      { n: "Inmuebles", x: 8, y: 96, w: 140, campos: ["*IdInmueble", "Tipología", "Dirección", "Superficie", "Precio", "Descripción"] },
      { n: "Periodos", x: 202, y: 96, w: 146, color: M, campos: ["*IdPeriodo", "#IdInmueble", "#IdArrendador", "#IdArrendatario", "Contrato", "Caducidad"] },
      { n: "Arrendatarios", x: 402, y: 8, w: 142, campos: ["*IdArrendatario", "Nombre", "Apellidos", "DNI", "IBAN", "Observaciones"] },
      { n: "Arrendadores", x: 402, y: 204, w: 142, campos: ["*IdArrendador", "Nombre", "Apellidos", "DNI", "IBAN", "Observaciones"] },
    ],
    [una(0, 1), una(2, 1, { dy2: 24 }), una(3, 1, { dy2: 72 })],
    GRANDE,
  ),
  "Del diagrama del taller a las tablas": figura(
    "Clientes, Coches, Reparaciones y Mecánicos",
    [
      { n: "Clientes", x: 14, y: 14, w: 148, campos: ["*IdCliente", "Nombre"] },
      { n: "Coches", x: 14, y: 176, w: 148, campos: ["*IdCoche", "Matrícula", "#IdCliente"] },
      { n: "Reparaciones", x: 314, y: 176, w: 152, color: M, campos: ["*IdReparación", "#IdCoche", "#IdMecánico", "Horas"] },
      { n: "Mecánicos", x: 314, y: 14, w: 152, campos: ["*IdMecánico", "Nombre"] },
    ],
    [una(0, 1), una(1, 2), una(3, 2)],
  ),
  "Un colegio: infantil": figura(
    "Profesores y Alumnos, relación 1:n",
    [
      { n: "Profesores", x: 20, y: 60, w: 156, campos: ["*IdProfesor", "Nombre", "Sueldo"] },
      { n: "Alumnos", x: 304, y: 60, w: 156, campos: ["*IdAlumno", "Nombre", "Alérgico", "Nota", "#IdProfesor"] },
    ],
    [una(0, 1)],
    { rh: 28, size: 19, r: 13 },
  ),
  "Un colegio: primaria": figura(
    "Profesores y Alumnos unidas por la tabla intermedia Clases",
    [
      { n: "Profesores", x: 14, y: 14, w: 150, campos: ["*IdProfesor", "Nombre", "Sueldo"] },
      { n: "Clases", x: 316, y: 176, w: 150, color: M, campos: ["*IdClase", "#IdProfesor", "#IdAlumno", "Nota"] },
      { n: "Alumnos", x: 14, y: 176, w: 150, campos: ["*IdAlumno", "Nombre", "Alérgico"] },
    ],
    [una(0, 1, { dy2: 0 }), una(2, 1, { dy2: 40, dy1: 40 })],
  ),
  "Cirujanos, intervenciones e instrumental": figura(
    "Cirujanos, Intervenciones, Usos e Instrumentos",
    [
      { n: "Cirujanos", x: 14, y: 8, w: 158, campos: ["*IdCirujano", "Nombre", "Teléfono"] },
      { n: "Intervenciones", x: 14, y: 162, w: 158, campos: ["*IdIntervención", "Nombre", "Duración", "BancoSangre", "#IdCirujano"] },
      { n: "Usos", x: 306, y: 162, w: 160, color: M, campos: ["*IdUso", "#IdIntervención", "#IdInstrumento"] },
      { n: "Instrumentos", x: 306, y: 8, w: 160, campos: ["*IdInstrumento", "Nombre", "Tipo"] },
    ],
    [una(0, 1), una(1, 2), una(3, 2)],
    { rh: 23, r: 10 },
  ),
  "Equipos ciclistas y carreras": figura(
    "Equipos, Ciclistas, Carreras, Equipaciones e Inscripciones",
    [
      { n: "Equipos", x: 8, y: 8, w: 140, campos: ["*IdEquipo", "Nombre", "Dirección", "Director"] },
      { n: "Equipaciones", x: 204, y: 8, w: 140, color: M, campos: ["*IdEquipación", "#IdEquipo", "#IdCarrera", "Maillot"] },
      { n: "Carreras", x: 402, y: 8, w: 142, campos: ["*IdCarrera", "Nombre", "Etapas", "Lugar", "Fecha"] },
      { n: "Ciclistas", x: 8, y: 222, w: 140, campos: ["*IdCiclista", "Nombre", "Nacimiento", "País", "#IdEquipo"] },
      { n: "Inscripciones", x: 204, y: 222, w: 140, color: M, campos: ["*IdInscripción", "#IdCiclista", "#IdCarrera", "Dorsal"] },
    ],
    [una(0, 3), una(0, 1), una(2, 1), una(3, 4), una(2, 4, { dy1: 84 })],
    GRANDE,
  ),
  "Una plataforma de transmisiones en directo": figura(
    "Autores, Transmisiones, Espectadores, Visualizaciones y Suscripciones",
    [
      { n: "Autores", x: 8, y: 8, w: 140, campos: ["*IdAutor", "Nick", "Contraseña", "Dirección", "Edad"] },
      { n: "Transmisiones", x: 202, y: 8, w: 146, campos: ["*IdTransmisión", "Título", "Duración", "Total", "#IdAutor"] },
      { n: "Visualizaciones", x: 400, y: 8, w: 148, color: M, campos: ["*IdVisualización", "#IdEspectador", "#IdTransmisión", "Tiempo"] },
      { n: "Suscripciones", x: 8, y: 222, w: 140, color: M, campos: ["*IdSuscripción", "#IdEspectador", "#IdAutor", "Nivel"] },
      { n: "Espectadores", x: 400, y: 222, w: 148, campos: ["*IdEspectador", "Nick", "Contraseña", "Edad", "País"] },
    ],
    [una(0, 1), una(1, 2), una(4, 2), una(0, 3), una(4, 3)],
    GRANDE,
  ),
  "Coches y concesionarios": figura(
    "Fabricantes, Modelos, Existencias, Concesionarios, Compras y Clientes",
    [
      { n: "Modelos", x: 8, y: 8, w: 140, campos: ["*IdModelo", "Nombre", "Gama", "Tipo", "#IdFabricante"] },
      { n: "Existencias", x: 200, y: 8, w: 148, color: M, campos: ["*IdExistencia", "#IdModelo", "#IdConcesionario", "Unidades"] },
      { n: "Concesionarios", x: 400, y: 8, w: 148, campos: ["*IdConcesionario", "Nombre", "Dirección", "Internet"] },
      { n: "Fabricantes", x: 8, y: 236, w: 140, campos: ["*IdFabricante", "Nombre", "País"] },
      { n: "Compras", x: 200, y: 236, w: 148, color: M, campos: ["*IdCompra", "#IdCliente", "#IdModelo", "#IdConcesionario"] },
      { n: "Clientes", x: 400, y: 236, w: 148, campos: ["*IdCliente", "Nombre", "DNI", "Dirección"] },
    ],
    [una(3, 0), una(0, 1), una(2, 1), una(0, 4, { dy1: 90 }), una(2, 4, { dy1: 84 }), una(5, 4, { dy1: 60, dy2: 60 })],
    GRANDE,
  ),
  "Una galería de arte": figura(
    "Artistas, Obras, Expuestas, Exposiciones, Comentarios, Visitantes y Billetes",
    [
      { n: "Artistas", x: 4, y: 8, w: 136, campos: ["*IdArtista", "Nombre", "Nacionalidad", "Nacimiento"] },
      { n: "Obras", x: 192, y: 8, w: 136, campos: ["*IdObra", "Título", "Año", "Técnica", "#IdArtista"] },
      { n: "Expuestas", x: 380, y: 8, w: 136, color: M, campos: ["*IdExpuesta", "#IdObra", "#IdExposición"] },
      { n: "Exposiciones", x: 568, y: 8, w: 136, campos: ["*IdExposición", "Nombre", "Inicio", "Fin"] },
      { n: "Comentarios", x: 192, y: 216, w: 136, color: M, campos: ["*IdComentario", "Texto", "#IdVisitante", "#IdObra"] },
      { n: "Visitantes", x: 380, y: 216, w: 136, campos: ["*IdVisitante", "DNI", "Nombre", "Edad"] },
      { n: "Billetes", x: 568, y: 216, w: 136, color: M, campos: ["*IdBillete", "Fecha", "Precio", "#IdVisitante", "#IdExposición"] },
    ],
    [una(0, 1), una(1, 2), una(3, 2), una(1, 4), una(5, 4), una(5, 6), una(3, 6)],
    { w: 710, h: 366, rh: 21, size: 16.5, r: 10.5 },
  ),
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => FIGURAS[e.title] ?? null);

export default function BasesDatosEjercicios() {
  return (
    <ExerciseNotebook id="inf4-ejercicios" title="Bases de datos" level="Fundamentos de Informática; Tema 4" exercises={EXERCISES} figures={FIGURES} />
  );
}

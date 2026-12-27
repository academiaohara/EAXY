import { renglones } from "@/components/lesson/notebook/uni-emp/tema7";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 7. La dirección de la empresa: funciones y niveles, organización, centralización y gestión de personas. */
export const TEMA_7: TestQuestion[] = [
  {
    id: "e7-ambito-funciones",
    lesson: "funciones-niveles-directivos",
    q: "¿Dónde se pueden aplicar las funciones de la dirección o gerencia?",
    options: ["En cualquier organización, pero solo en la cúspide", "Solo en las empresas, en cualquier nivel", "En cualquier organización y en cualquier nivel jerárquico", "Solo en las empresas y solo en la cúspide"],
    answer: 2,
    steps: [
      { say: "Un hospital público o un club también planifican, organizan, dirigen personas y controlan:", tex: renglones("cualquier organización") },
      { say: "Y un encargado hace las cuatro, con menos tiempo para planificar y más para controlar:", tex: renglones("cualquier nivel") },
    ],
  },
  {
    id: "e7-eficaz",
    lesson: "funciones-niveles-directivos",
    q: "Una empresa lleva tres años abierta y en el último ha alcanzado, por primera vez, los objetivos que se había fijado. ¿Cómo ha sido ese año, según este dato?",
    options: ["Eficiente", "Eficaz", "Excelente", "Productivo"],
    answer: 1,
    steps: [
      { say: "El único dato es que ha llegado a su objetivo:", tex: renglones("resultado = objetivo") },
      { say: "No se dice cuántos recursos ha gastado, así que no se puede hablar de eficiencia:", tex: r`\dfrac{\text{resultado}}{\text{recursos}} = \text{?}` },
    ],
  },
  {
    id: "e7-eficiencia-cuentas",
    lesson: "funciones-niveles-directivos",
    q: "Dos equipos tenían que montar 240 muebles. El primero monta 240 en 80 horas; el segundo, 240 en 60 horas. ¿Qué se puede afirmar?",
    options: ["Los dos son eficaces, y el segundo es más eficiente", "Solo el segundo es eficaz", "Los dos son igual de eficientes", "El primero es más eficiente, porque trabaja más horas"],
    answer: 0,
    steps: [
      { say: "Los dos llegan al objetivo:", tex: r`240 = 240` },
      { say: "Se dividen los muebles entre las horas:", tex: r`\dfrac{240}{80} = 3 \qquad \dfrac{240}{60} = 4` },
    ],
  },
  {
    id: "e7-control",
    lesson: "funciones-niveles-directivos",
    q: "Una jefa compara las ventas del mes con las previstas y, como son más bajas, cambia el horario de las tiendas. ¿Qué función directiva está haciendo?",
    options: ["Planificar", "Organizar", "Dirigir personas", "Controlar"],
    answer: 3,
    steps: [
      { say: "Primero compara lo que ha pasado con lo que se esperaba:", tex: renglones("ventas reales y ventas previstas") },
      { say: "Después toma una medida para corregir la diferencia:", tex: renglones("nuevo horario") },
    ],
  },
  {
    id: "e7-especializar",
    lesson: "puestos-especializacion",
    q: "¿Cuál es un inconveniente de especializar mucho los puestos?",
    options: ["Se tarda más en aprender cada tarea", "Hacen falta más esfuerzos para coordinar los puestos", "Se pierde tiempo al cambiar de tarea", "Resulta más difícil sustituir a un trabajador"],
    answer: 1,
    steps: [
      { say: "Con pocas tareas por puesto se aprende antes y no se cambia de tarea:", tex: renglones("ventajas: tiempo y destreza") },
      { say: "Pero cada puesto depende de los demás:", tex: renglones("uno se para: el siguiente espera") },
    ],
  },
  {
    id: "e7-cadena",
    lesson: "puestos-especializacion",
    q: "Una cadena tiene tres puestos que tardan 5, 8 y 6 minutos por unidad. Ya en marcha, ¿cuántas unidades salen en 480 minutos?",
    options: ["96", "80", "25", "60"],
    answer: 3,
    steps: [
      { say: "El puesto más lento marca el ritmo:", tex: r`t_{\text{máx}} = 8 \text{ min}` },
      { say: "Sale una unidad cada 8 minutos:", tex: r`\dfrac{480}{8} = 60` },
    ],
  },
  {
    id: "e7-enriquecer",
    lesson: "puestos-especializacion",
    q: "A una operaria se le permite organizar su trabajo del día y revisar ella misma la calidad de sus piezas. ¿Qué se ha hecho con su puesto?",
    options: ["Enriquecerlo", "Especializarlo más", "Rotarlo", "Centralizarlo"],
    answer: 0,
    steps: [
      { say: "No recibe más tareas iguales ni cambia de puesto:", tex: renglones("mismo puesto; mismas piezas") },
      { say: "Recibe parte de lo que antes decidía su jefe:", tex: renglones("planificar y controlar lo suyo") },
    ],
  },
  {
    id: "e7-divisiones",
    lesson: "departamentos-organigrama",
    q: "Una empresa se organiza en tres divisiones: Hospitales, Colegios y Particulares. ¿Qué criterio ha seguido?",
    options: ["Funciones", "Zona geográfica", "Tipo de cliente", "Producto"],
    answer: 2,
    steps: [
      { say: "Los tres nombres responden a una misma pregunta:", tex: renglones("¿quién compra?") },
      { say: "No dicen qué se vende, dónde se vende ni qué tarea se hace:", tex: renglones("producto; zona; función: no") },
    ],
  },
  {
    id: "e7-funcional",
    lesson: "departamentos-organigrama",
    q: "¿A qué empresa le conviene más agrupar los puestos por funciones?",
    options: ["A la que fabrica coches, seguros y yogures", "A la que vende un solo producto en un solo país", "A la que trabaja con normas distintas en cada continente", "A la que lleva a la vez diez obras muy diferentes"],
    answer: 1,
    steps: [
      { say: "La agrupación por funciones junta a los especialistas y no repite puestos:", tex: renglones("producción; marketing; finanzas") },
      { say: "Funciona mejor cuando casi nada cambia de un pedido a otro:", tex: renglones("1 producto; 1 mercado") },
    ],
  },
  {
    id: "e7-matricial",
    lesson: "departamentos-organigrama",
    q: "¿Qué distingue a la estructura matricial de las demás?",
    options: ["No tiene ningún jefe", "Todas las decisiones las toma el dueño", "Solo existe en empresas pequeñas", "Cada persona depende de dos jefes a la vez"],
    answer: 3,
    steps: [
      { say: "Se cruzan dos criterios, como funciones y proyectos:", tex: renglones("columnas: funciones", "filas: proyectos") },
      { say: "Cada persona está en un cruce:", tex: renglones("jefe de función + jefe de proyecto") },
    ],
  },
  {
    id: "e7-falsa-organizacion",
    lesson: "centralizacion-organizacion-informal",
    q: "¿Cuál de estas afirmaciones sobre la organización de una empresa es falsa?",
    options: ["El organigrama suele reflejar la organización informal", "Se pueden combinar los criterios funcional y geográfico", "Si deciden muy pocas personas, la empresa está centralizada", "El organigrama representa de forma esquemática la organización formal"],
    answer: 0,
    steps: [
      { say: "Un departamento de finanzas común y divisiones por zona pueden convivir:", tex: renglones("estructura mixta") },
      { say: "Centralizar es concentrar la autoridad para decidir:", tex: renglones("deciden pocos: centralizada") },
      { say: "Las relaciones que surgen del trato no las diseña nadie, y no se dibujan:", tex: renglones("organigrama: solo la formal") },
    ],
  },
  {
    id: "e7-jefes",
    lesson: "centralizacion-organizacion-informal",
    q: "Una empresa tiene 36 operarios y un ámbito de control de 6 en todos los niveles. ¿Cuántos jefes necesita en total?",
    options: ["6", "12", "7", "42"],
    answer: 2,
    steps: [
      { say: "Se divide entre el ámbito hasta llegar a una persona:", tex: r`\dfrac{36}{6} = 6 \qquad \dfrac{6}{6} = 1` },
      { say: "Se suman los jefes de los dos niveles:", tex: r`6 + 1 = 7` },
    ],
  },
  {
    id: "e7-descentralizar",
    lesson: "centralizacion-organizacion-informal",
    q: "Una cadena de hoteles deja que cada director decida los precios del suyo. ¿Qué puede empeorar con este cambio?",
    options: ["La rapidez de respuesta", "La coordinación entre los hoteles", "La motivación de los directores", "El uso de la información local"],
    answer: 1,
    steps: [
      { say: "La decisión pasa de una persona a muchas:", tex: renglones("descentralizar") },
      { say: "Cada uno mira su hotel, y pueden acabar compitiendo entre sí:", tex: renglones("hotel A: 90 €", "hotel B, al lado: 60 €") },
    ],
  },
  {
    id: "e7-perfil",
    lesson: "reclutamiento-seleccion",
    q: "¿Cuál de estas afirmaciones sobre los recursos humanos de una empresa es correcta?",
    options: ["El organigrama se dibuja a partir de los perfiles de la plantilla", "La formación la debe dar siempre la propia empresa", "Las tareas de un puesto se deciden después de elegir a la persona", "El perfil de un puesto se obtiene de la descripción de sus tareas"],
    answer: 3,
    steps: [
      { say: "Primero se decide qué hay que hacer en el puesto:", tex: renglones("tareas: negociar con Francia") },
      { say: "Y de ahí, qué necesita quien lo haga:", tex: renglones("perfil: francés") },
    ],
  },
  {
    id: "e7-externo",
    lesson: "reclutamiento-seleccion",
    q: "Un empleado recomienda a una amiga que trabaja en otra empresa, y esta se presenta a la vacante. ¿Qué tipo de reclutamiento es?",
    options: ["Externo", "Interno", "Una promoción", "Una rotación de puestos"],
    answer: 0,
    steps: [
      { say: "Se mira de dónde viene la candidata, no quién avisó:", tex: renglones("trabaja en otra empresa") },
      { say: "Todavía no es parte de la plantilla:", tex: renglones("viene de fuera") },
    ],
  },
  {
    id: "e7-fiable",
    lesson: "reclutamiento-seleccion",
    q: "Una prueba da casi la misma nota cada vez que la hace la misma persona, pero esa nota no tiene relación con lo bien que trabaja después. ¿Cómo es la prueba?",
    options: ["Válida, pero no fiable", "Fiable y válida", "Fiable, pero no válida", "Ni fiable ni válida"],
    answer: 2,
    steps: [
      { say: "Los resultados se repiten:", tex: renglones("7,1; 7,0; 7,2: fiable") },
      { say: "Pero no predicen el trabajo futuro:", tex: renglones("nota alta; rendimiento bajo: no válida") },
    ],
  },
  {
    id: "e7-desarrollo",
    lesson: "formacion-evaluacion-retribucion",
    q: "Una empresa enseña a llevar equipos a una técnica que, dentro de dos años, podría ser jefa. ¿Qué tipo de formación es?",
    options: ["Capacitación, porque mejora su puesto actual", "Desarrollo, porque la prepara para un puesto futuro", "Reclutamiento interno, porque ya trabaja allí", "Evaluación del desempeño, porque se valora su trabajo"],
    answer: 1,
    steps: [
      { say: "Para su trabajo de hoy no necesita saber llevar equipos:", tex: renglones("hoy: técnica") },
      { say: "Lo aprende para el puesto que puede tener más adelante:", tex: renglones("en dos años: jefa") },
    ],
  },
  {
    id: "e7-objetiva",
    lesson: "formacion-evaluacion-retribucion",
    q: "¿Cuál de estas es una medida objetiva del rendimiento?",
    options: ["La opinión de su jefa sobre su esfuerzo", "Lo amable que parece con los clientes", "El interés que muestra en las reuniones", "El número de piezas sin defectos que fabrica"],
    answer: 3,
    steps: [
      { say: "Una medida objetiva se cuenta, y dos personas obtienen el mismo número:", tex: renglones("piezas buenas: 184") },
      { say: "Una subjetiva depende de quien evalúa:", tex: renglones("esfuerzo; trato; interés") },
    ],
  },
  {
    id: "e7-retribucion",
    lesson: "formacion-evaluacion-retribucion",
    q: "Una empleada recibe 24 000 € de sueldo, 3000 € de comisiones y un seguro médico que vale 800 €. ¿Cuánto suma su retribución directa?",
    options: ["27 000 €", "24 000 €", "27 800 €", "24 800 €"],
    answer: 0,
    steps: [
      { say: "La directa es la que se recibe en dinero:", tex: renglones("sueldo; comisiones") },
      { say: "El seguro es una prestación, y va en la indirecta:", tex: r`24\,000 + 3000 = 27\,000 \text{ €}` },
    ],
  },
  {
    id: "e7-comision",
    lesson: "formacion-evaluacion-retribucion",
    q: "Un comercial cobra 1500 € fijos al mes y un 2 % de sus ventas. ¿Cuánto cobra el mes que vende 25 000 €?",
    options: ["1550 €", "6500 €", "2000 €", "1530 €"],
    answer: 2,
    steps: [
      { say: "El salario es el fijo más la comisión:", tex: r`S = F + c \cdot V` },
      { say: "La comisión, en tanto por uno:", tex: r`S = 1500 + 0{,}02 \cdot 25\,000 = 1500 + 500 = 2000 \text{ €}` },
    ],
  },
];

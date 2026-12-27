import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 6 lecciones del Tema 7 de Empresa, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const G01_DOUBTS: Pages = [
  [
    d("gerencia", "¿Dirección y gerencia son lo mismo?", "Aquí, sí: gerencia, dirección o administración nombran el mismo proceso de coordinar personas y recursos.", "En el examen aparecen como «gerencia o dirección en sentido amplio»."),
    d("controlar-vigilar", "¿Controlar es vigilar a la gente?", "No. Es comparar el resultado con el plan y corregir la diferencia.", "Puede bastar con mirar un número cada semana."),
  ],
  [
    d("club", "¿Un club de barrio también se dirige?", "Sí: planifica la temporada, reparte tareas, motiva a los voluntarios y revisa las cuentas.", "Por eso las funciones valen para cualquier organización, tenga o no ánimo de lucro."),
    d("porcentajes", "¿Tengo que saberme los porcentajes?", "No, son orientativos. Lo que se pregunta es la tendencia.", "Al subir de nivel crece planificar y baja controlar."),
  ],
  [d("eficiente-sin", "¿Se puede ser eficiente sin ser eficaz?", "Con la definición del curso, no: ser eficiente es alcanzar el objetivo con menos recursos.", "El equipo 3 es productivo, pero no ha llegado.")],
  [d("superar", "¿Y si se supera el objetivo?", "También es eficaz: ha llegado, y ha pasado de largo.", "Superarlo no dice nada de la eficiencia; faltan los recursos.")],
  [d("dudo-zona", "¿Por qué repartir pedidos no es de la alta dirección?", "Porque aplica un plan que ya está decidido a unas tiendas concretas.", "La alta dirección decide el plan; el mando intermedio lo traduce.")],
];

export const G02_DOUBTS: Pages = [
  [d("puesto-persona", "¿Puesto y persona es lo mismo?", "No. El puesto sigue existiendo cuando la persona se va o está de vacaciones.", "Por eso se describe por sus tareas y no por quien lo ocupa.")],
  [
    d("primera-hora", "¿En la primera hora salen 6 de verdad?", "En la primera, no: la cadena tarda en llenarse. El dibujo es una hora con la cadena ya en marcha.", "En una jornada entera, ese arranque se nota poco."),
    d("cuatro-seis", "¿De dónde sale el 4?", "Son cuatro personas y cada una termina una bicicleta por hora.", "Se comparan las mismas cuatro personas organizadas de dos maneras."),
  ],
  [d("ampliar-enriquecer", "¿Ampliar y enriquecer no es lo mismo?", "Ampliar añade tareas del mismo tipo. Enriquecer añade responsabilidad: decidir cómo hacerlo y revisarlo.", "Montar también los frenos es ampliar; organizar tú el pedido es enriquecer.")],
  [d("cuello", "¿Por qué manda el puesto más lento?", "Porque los demás tienen que esperarlo: no puede salir más de lo que pasa por él.", "Es lo mismo que un carril cortado en una autopista.")],
  [d("seis-min", "¿Por qué justo 6 minutos?", "Las tareas suman 18 minutos. Entre tres puestos, lo mejor posible es 18 entre 3.", "Si un puesto baja de 6, otro tiene que pasar de 6.")],
];

export const G03_DOUBTS: Pages = [
  [d("mejor", "¿Qué estructura es la mejor?", "Ninguna lo es siempre. Depende del tamaño, de los productos y de los mercados.", "Con un solo producto y un solo país, la funcional suele bastar.")],
  [d("divisional", "¿Por zona también es divisional?", "Sí: cada división reúne lo necesario para su producto, su tipo de cliente o su zona.", "Dentro de cada una se vuelve a agrupar, casi siempre por funciones.")],
  [
    d("mixta-matricial", "¿Cómo distingo mixta y matricial?", "Cuenta los jefes de una persona. En la mixta tiene uno; en la matricial, dos.", "En la mixta los criterios van uno al lado del otro; en la matricial se cruzan."),
    d("matricial-uso", "¿Quién usa la matricial?", "Empresas que trabajan por proyectos: ingeniería, construcción, programas informáticos.", "Cuando el proyecto acaba, la persona sigue en su departamento."),
  ],
  [d("finanzas-central", "¿Por qué finanzas suele ser común?", "Porque el dinero es de toda la empresa, y conviene negociar con los bancos una sola vez.", "Repetirla en cada división duplicaría puestos.")],
  [d("mover", "Me he equivocado de jefe, ¿cómo lo cambio?", "Pulsa el puesto y después al jefe correcto. Se mueve con todo lo que cuelgue de él.", "Si lo pulsas dos veces seguidas, se suelta la selección.")],
];

export const G04_DOUBTS: Pages = [
  [d("ambito-ideal", "¿Hay un ámbito ideal?", "No. Con tareas iguales y sencillas, un jefe lleva a muchas personas; con trabajos complejos, a pocas.", "Una encargada puede llevar 15 cajeras; un jefe de cirugía, no.")],
  [
    d("plana-descentralizada", "¿Plana y descentralizada son lo mismo?", "No, aunque suelen ir juntas. Plana habla de los niveles; descentralizada, de quién decide.", "Una empresa con dos niveles puede tener un dueño que lo decide todo."),
    d("todo-nada", "¿Hay que elegir una de las dos?", "Es cuestión de grado. Se puede centralizar la compra de ropa y dejar que cada tienda decida los cambios.", "Se centraliza lo que tiene que ser igual en todas partes."),
  ],
  [d("informal-mala", "¿La informal es mala?", "No. A menudo resuelve en un café lo que por el camino oficial tarda una semana.", "La dirección no la diseña, pero le conviene conocerla.")],
  [d("no-exacto", "¿Y si la división no es exacta?", "Se redondea hacia arriba. Con 50 operarios y ámbito 8 salen 6,25: hacen falta 7 jefes.", "El último llevará a menos personas.")],
  [d("sol-luis", "Preguntar por trabajo, ¿no es formal?", "Lo formal es lo que manda el organigrama. Sol no es la jefa de Luis ni está en su departamento.", "Luis le pregunta porque sabe, no porque le toque.")],
];

export const G05_DOUBTS: Pages = [
  [d("descripcion", "¿Descripción y especificación?", "La descripción habla del puesto: qué se hace. La especificación, o perfil, de la persona: qué necesita.", "Las dos forman el análisis del puesto.")],
  [d("ett", "¿Una empresa de trabajo temporal cuenta como externo?", "Sí: la persona no viene de la plantilla.", "También son externos los anuncios, las webs de empleo y los centros de estudios.")],
  [
    d("valida-sin-fiable", "¿Puede ser válida y no fiable?", "En la práctica, no. Si cada vez da un resultado distinto, no sirve para predecir nada.", "La fiabilidad hace falta para la validez, pero no basta."),
    d("comprobar", "¿Cómo se comprueba la validez?", "Se compara la nota de la prueba con cómo trabaja esa persona meses después.", "Si quienes sacaron buena nota rinden más, la prueba es válida."),
  ],
  [d("ascenso-baja", "¿Un ascenso cuenta como baja?", "Para ese puesto, sí: la persona sigue en la empresa, pero deja el hueco.", "Es el efecto del reclutamiento interno: tapa una vacante y abre otra.")],
  [d("cuanto-junto", "¿Cómo de juntos tienen que estar?", "Basta con que ocupen casillas vecinas.", "En la diana 2, alrededor de la casilla del centro; en la 1, en una esquina.")],
];

export const G06_DOUBTS: Pages = [
  [d("mismo-curso", "¿Un mismo curso puede ser las dos cosas?", "Sí. Depende de para qué se hace: si es para el puesto de ahora, es capacitación.", "Un curso de inglés sirve a uno hoy y a otro para su próximo puesto.")],
  [d("cual-uso", "¿Cuál es mejor?", "Se combinan. La objetiva evita favoritismos, y la subjetiva recoge lo que no se puede contar.", "En un puesto de ventas pesa más la primera; en uno creativo, la segunda.")],
  [
    d("coche", "¿Y un coche de empresa?", "Es indirecta: una prestación, no dinero.", "Aunque valga mucho, no llega como euros en la nómina."),
    d("extra", "¿Las horas extra son un incentivo?", "Son dinero, así que retribución directa. Pero pagan tiempo, no resultados.", "Un incentivo depende de lo que se consigue."),
  ],
  [d("siempre-comision", "¿Conviene siempre la de más comisión?", "Solo si se pasa de esas ventas. Y tiene más riesgo: en un mes malo se cobra menos.", "La empresa también lo nota: con más fijo, paga aunque no se venda.")],
  [d("pendiente", "¿Cómo leo la comisión en la gráfica?", "Es lo que sube el salario por cada euro vendido: la pendiente de la recta.", "El fijo es la altura a la que empieza, con ventas 0.")],
];

import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las 6 lecciones del Tema 2 de Empresa, una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];
const d = (id: string, label: string, message: string, detail: string): NotebookDoubt => ({ id, label, message, detail: [detail] });

export const B01_DOUBTS: Pages = [
  [
    d("servicio", "¿Y si no fabrica nada?", "También transforma. Una peluquería convierte horas de trabajo, tijeras y champú en un servicio.", "Producir es crear bienes o prestar servicios."),
    d("ong", "¿Una ONG es una empresa?", "Produce y se organiza como una, pero no busca un beneficio que repartir. Por eso se la llama entidad sin ánimo de lucro.", "Coordinar factores no basta para distinguirlas: hay que mirar el fin."),
  ],
  [d("cerrado", "¿Qué sería un sistema cerrado?", "Uno que no intercambia nada con el exterior. Ninguna empresa lo es: siempre compra, vende y paga.", "En la práctica casi no existen; es una idea para comparar.")],
  [
    d("personal", "¿Dónde va la gestión de personal?", "Depende del autor. Muchos la ponen en el subsistema directivo y otros en el real.", "En el examen, mira la clasificación que use tu asignatura. Contratar y dirigir personas es siempre decidir y organizar."),
    d("marketing", "¿El marketing es del real?", "Sí: comprar, producir y vender son el subsistema real, el que mueve los bienes.", "El cobro de esa venta ya es del financiero."),
  ],
  [d("dos-subsistemas", "¿Una tarea puede tocar dos?", "Sí. Comprar una máquina es real, y pagarla, financiero. Separa la frase en dos y clasifica cada parte.", "Los subsistemas están conectados: por eso se dibujan con flechas entre ellos.")],
  [d("al-reves", "¿Por qué el dinero va al revés?", "Porque es la contrapartida: quien recibe algo lo paga. La harina entra y el dinero sale.", "El préstamo es distinto: entra dinero ahora, y saldrá cuando se devuelva.")],
];

export const B02_DOUBTS: Pages = [
  [
    d("cual-bueno", "¿Cuál de los tres enfoques es el bueno?", "Son tres formas de mirar lo mismo. El clásico es el más simple; los otros dos explican mejor una empresa grande, donde manda más de uno.", "En el examen fíjate en las palabras: «maximizar el beneficio», «grupos con objetivos distintos» o «riqueza conjunta»."),
    d("riesgo", "¿Ganar más no es siempre mejor?", "No. Ganar 10 000 € habiendo invertido 50 000 € es mejor que ganarlos con un millón.", "Por eso se usa la rentabilidad, que se ve en el Tema 4."),
  ],
  [d("competidores", "¿Los competidores también cuentan?", "Sí, como grupo externo: a ellos también les afecta lo que haces, y se les debe una competencia leal.", "Lo mismo vale para los sindicatos, la prensa o las asociaciones de consumidores.")],
  [d("ley-rsc", "¿Pagar los impuestos es responsabilidad social?", "Es cumplir la ley. La RSC empieza ahí, pero añade compromisos que nadie obliga a tomar.", "Un código de conducta o una memoria de sostenibilidad son documentos en los que la empresa los pone por escrito.")],
  [d("todos-grupos", "¿Tengo que nombrarlos a todos?", "Nombra a los que afecta la decisión, y busca siempre alguno de dentro y alguno de fuera.", "El que más se olvida es el entorno: vecinos y medio ambiente.")],
  [d("accionista-dentro", "¿Un accionista que nunca pisa la empresa es interno?", "Sí: es propietario, aunque no trabaje en ella.", "Interno no significa estar en el edificio, sino formar parte de la empresa.")],
];

export const B03_DOUBTS: Pages = [
  [
    d("panaderia-dos", "¿Una panadería que hace pan es industria o comercio?", "Se mira su actividad principal. Si cuece el pan que vende, transforma; si solo lo revende, es comercio.", "La CNAE da un código a cada actividad para no tener que discutirlo."),
    d("mina", "¿Una mina es industria?", "En esta clasificación, no: extrae un recurso de la naturaleza, así que es del sector primario.", "Hay estadísticas que ponen la minería con la industria. En tus apuntes va en el primario."),
  ],
  [
    d("o-y", "¿Tengo que cumplir los tres límites?", "No. El de empleados, siempre. De los otros dos, basta con uno.", "Una empresa que factura mucho y tiene pocos bienes puede seguir siendo mediana."),
    d("un-ano", "¿Y si se pasa solo un año?", "No cambia de categoría: tiene que pasarse dos años seguidos.", "Así una empresa no salta de grupo por un año raro."),
  ],
  [d("mitad", "¿Mixta es mitad y mitad?", "No hace falta. Es mixta si hay capital privado y público, en cualquier proporción.", "Quien tiene más de la mitad suele controlarla.")],
  [d("empezar", "¿Por dónde empiezo?", "Por los empleados: es la condición que no se puede saltar.", "Si tiene 250 o más, ya es grande, y no hace falta mirar nada más.")],
  [d("seis-empleados", "¿Con 6 empleados puede ser mediana?", "Sí. Al facturar 60 millones no cabe en las categorías pequeñas, salvo que su balance sea muy bajo.", "Los empleados ponen el tope; el dinero también puede subirte de grupo.")],
];

export const B04_DOUBTS: Pages = [
  [
    d("autonomo", "¿Es lo mismo que autónomo?", "Casi. Autónomo es quien trabaja por su cuenta y cotiza así; empresario individual es la forma jurídica del negocio.", "El socio que dirige una SL también suele cotizar como autónomo."),
    d("casa-protegida", "¿No hay forma de salvar la casa?", "Sí: inscribirse como emprendedor de responsabilidad limitada protege la vivienda habitual, con condiciones.", "La regla general, la que se pregunta, es la responsabilidad ilimitada."),
  ],
  [
    d("slu", "¿Una sociedad de una sola persona?", "Sí: sociedad limitada unipersonal, SLU. El mínimo de una SL es un socio.", "La sociedad es distinta de su dueña, aunque solo haya una."),
    d("aval", "¿De verdad nunca pierdo lo mío?", "Si firmas un aval personal para un préstamo, respondes de ese préstamo con lo tuyo.", "Los bancos lo piden a menudo a empresas pequeñas."),
  ],
  [
    d("tres-mil", "¿Qué pongo en el examen, 1 o 3000 €?", "La ley vigente dice 1 €. Si la pregunta es antigua y la única opción razonable es 3000 €, ya sabes de dónde viene.", "El cambio es de 2022. Ante la duda, pregunta qué ley se usa."),
    d("reserva-que", "¿Qué es una reserva?", "Beneficio que no se reparte y se queda en la sociedad.", "Aquí sirve para que, poco a poco, haya 3000 € entre capital y reserva."),
  ],
  [d("solidaria", "¿Qué es responder solidariamente?", "Que el acreedor puede pedir todo a cualquiera de los socios, y luego ellos se ajustan entre sí.", "Solo hasta la diferencia que falta para los 3000 €.")],
  [d("mas-deuda", "¿Los acreedores se quedan sin cobrar?", "En la SL, sí, la parte que no cubran los bienes de la sociedad.", "Por eso miran bien el capital y piden garantías antes de prestar.")],
];

export const B05_DOUBTS: Pages = [
  [
    d("nominal-precio", "¿El nominal es lo que cuesta la acción?", "No. El nominal es la parte del capital que representa. El precio lo pone quien compra y quien vende.", "Una acción de 1 € de nominal puede cotizar a 20 €."),
    d("sa-un-socio", "¿También vale con un solo socio?", "Sí: sociedad anónima unipersonal, SAU.", "Los 60 000 € hacen falta igual."),
  ],
  [d("sin-junta", "¿La junta dirige la empresa?", "No: se reúne para lo importante, como aprobar las cuentas o ampliar el capital. El día a día es de los directivos.", "La ordinaria es una vez al año. Se pueden convocar otras, extraordinarias.")],
  [
    d("independiente", "¿Qué hace un consejero independiente?", "No trabaja en la empresa ni representa a un gran accionista. Puede vigilar a unos y a otros.", "Protege sobre todo a los accionistas pequeños."),
    d("bolsa", "¿Todas las SA cotizan en bolsa?", "No, solo unas pocas. Pero toda empresa española que cotiza es una SA.", "En una SA familiar las acciones están en pocas manos, y los estatutos pueden limitar su venta."),
  ],
  [d("resto", "¿Cuándo se paga el resto?", "Cuando digan los estatutos o los administradores. Hasta entonces es una deuda del socio con la sociedad.", "En la SL no pasa: las participaciones se pagan enteras al constituirla.")],
  [d("bloque-cinco", "¿Por qué bloques de 5000 €?", "Para que quepan en el dibujo. Doce bloques son 60 000 €.", "La cuarta parte de 12 bloques son 3.")],
];

export const B06_DOUBTS: Pages = [
  [
    d("sll-sal", "¿Qué capital necesita?", "El de su forma: si es limitada laboral, desde 1 €; si es anónima laboral, 60 000 €.", "«Laboral» es un apellido que se añade a una SL o a una SA."),
    d("dos-socios", "¿Si nadie pasa de un tercio, cuántos socios hacen falta?", "Al menos tres. La ley permite empezar con dos trabajadores al 50 %, y les da 36 meses para ajustarse.", "También hay una excepción para entidades públicas y sin ánimo de lucro."),
  ],
  [
    d("minimo-coop", "¿Tampoco tiene capital mínimo?", "La ley no fija una cifra común: cada cooperativa pone la suya en sus estatutos.", "Los estatutos son el documento con las reglas de la sociedad."),
    d("reparto-coop", "¿Cómo se reparte lo que gana?", "Según lo que cada socio ha hecho con la cooperativa: lo que ha trabajado, entregado o comprado. Se llama retorno.", "Antes, una parte va por ley a un fondo de reserva y a otro de educación."),
  ],
  [d("comanditaria", "¿Qué es una comanditaria?", "Una sociedad con dos clases de socios: los colectivos, que responden con todo, y los comanditarios, que solo arriesgan lo aportado.", "Se usa muy poco, igual que la colectiva.")],
  [d("varias-validas", "¿Puede valer más de una?", "En la vida real, sí. En el examen el enunciado da una pista que decide: bolsa, un voto por socio, sin capital…", "Subraya esa pista antes de mirar las opciones.")],
  [d("laboral-coop", "¿Laboral o cooperativa?", "Mira el voto. En la laboral cuenta el capital; en la cooperativa, cada socio tiene uno.", "En las dos pueden mandar los trabajadores.")],
];

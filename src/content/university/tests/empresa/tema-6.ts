import { renglones } from "@/components/lesson/notebook/uni-emp/tema6";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 6. Marketing: preguntas cortas de estudios de mercado, segmentación y las cuatro políticas del marketing mix. */
export const TEMA_6: TestQuestion[] = [
  {
    id: "e6-marketing-ventas",
    lesson: "sistema-marketing",
    q: "¿Qué diferencia al marketing de las ventas?",
    options: ["El marketing solo se ocupa de los anuncios", "El marketing parte del comprador e incluye las ventas", "Las ventas empiezan antes que el marketing", "Las ventas son cosa de servicios y el marketing, de bienes"],
    answer: 1,
    steps: [
      { say: "Las ventas ponen el acento en el vendedor; el marketing, en el comprador:", tex: renglones("marketing: ¿qué necesita?") },
      { say: "Y la venta es solo una parte del recorrido:", tex: renglones("necesidad; producto; venta; posventa") },
    ],
  },
  {
    id: "e6-estrategico",
    lesson: "sistema-marketing",
    q: "¿Cuál de estas tareas es de marketing estratégico?",
    options: ["Repartir muestras en un supermercado", "Fijar un descuento por volumen", "Detectar qué necesidades están mal atendidas", "Contratar a un mayorista"],
    answer: 2,
    steps: [
      { say: "El marketing estratégico analiza el mercado antes de decidir:", tex: renglones("analizar; detectar; orientar") },
      { say: "El operativo toma las cuatro decisiones del mix:", tex: renglones("producto; precio; distribución; comunicación") },
    ],
  },
  {
    id: "e6-fuente-primaria",
    lesson: "estudios-mercado",
    q: "En un estudio de mercado, ¿cuál de estas fuentes de información no es primaria?",
    options: ["Un artículo de una revista del sector", "Una encuesta a posibles clientes", "Una entrevista a fondo con una experta", "La observación directa en una tienda"],
    answer: 0,
    steps: [
      { say: "Una fuente primaria se crea para ese estudio:", tex: renglones("encuesta; entrevista; observación") },
      { say: "Una secundaria ya existía, hecha por otros o con otro fin:", tex: renglones("artículo; informe; estadística") },
    ],
  },
  {
    id: "e6-cualitativo",
    lesson: "estudios-mercado",
    q: "Una empresa reúne a ocho personas para que hablen durante dos horas de un producto. Este estudio…",
    options: ["mide con precisión la opinión de la población", "es cuantitativo, porque participan varias personas", "usa una fuente secundaria externa", "es cualitativo y no representa a toda la población"],
    answer: 3,
    steps: [
      { say: "Son pocas personas y mucha información de cada una:", tex: renglones("dinámica de grupo: cualitativo") },
      { say: "Con tan pocas no se pueden dar porcentajes de todos los clientes:", tex: renglones("8 personas: no representativo") },
    ],
  },
  {
    id: "e6-estratificado",
    lesson: "estudios-mercado",
    q: "Una empresa tiene 600 clientes particulares y 200 empresas. Con un muestreo estratificado proporcional de 80 clientes, ¿cuántas empresas se eligen?",
    options: ["20", "40", "25", "60"],
    answer: 0,
    steps: [
      { say: "Calculamos qué parte de los clientes son empresas:", tex: r`\frac{200}{600 + 200} = 0{,}25` },
      { say: "Aplicamos esa parte a la muestra:", tex: r`80 \cdot 0{,}25 = 20` },
    ],
  },
  {
    id: "e6-fases-encuesta",
    lesson: "estudios-mercado",
    q: "¿Qué se hace primero en una encuesta?",
    options: ["Escribir las preguntas", "Delimitar la población objetivo", "Calcular el tamaño de la muestra", "Salir a entrevistar"],
    answer: 1,
    steps: [
      { say: "Sin saber de quién se habla no se puede elegir a nadie:", tex: renglones("población; muestra; personas") },
      { say: "Lo demás viene detrás:", tex: renglones("cuestionario; trabajo de campo; informe") },
    ],
  },
  {
    id: "e6-concentrado",
    lesson: "segmentacion-posicionamiento",
    q: "Un taller fabrica solo sillas de ruedas para jugar al baloncesto. ¿Qué estrategia sigue?",
    options: ["Marketing indiferenciado", "Marketing diferenciado", "Distribución intensiva", "Marketing concentrado"],
    answer: 3,
    steps: [
      { say: "Contamos los segmentos a los que se dirige:", tex: renglones("solo uno: deportistas") },
      { say: "Las tres estrategias se distinguen por eso:", tex: renglones("todos igual; cada uno lo suyo; solo uno") },
    ],
  },
  {
    id: "e6-variables",
    lesson: "segmentacion-posicionamiento",
    q: "Una cadena de hoteles separa a sus clientes en los que viajan por trabajo una vez por semana y los que viajan en vacaciones. ¿Qué tipo de variable usa?",
    options: ["Geográfica", "Demográfica", "Conductual", "De tamaño del cliente"],
    answer: 2,
    steps: [
      { say: "Miramos en qué se diferencian los dos grupos:", tex: renglones("motivo y frecuencia del viaje") },
      { say: "Eso describe cómo compran, no quiénes son ni dónde viven:", tex: renglones("uso; frecuencia; ventaja buscada") },
    ],
  },
  {
    id: "e6-cuota",
    lesson: "segmentacion-posicionamiento",
    q: "Una empresa vende 240 000 € en un mercado en el que sus rivales venden, entre todos, 960 000 €. ¿Cuál es su cuota de mercado?",
    options: ["25 %", "20 %", "4 %", "40 %"],
    answer: 1,
    steps: [
      { say: "Sumamos las ventas de todos, también las suyas:", tex: r`240\,000 + 960\,000 = 1\,200\,000 \text{ €}` },
      { say: "Dividimos sus ventas entre el total:", tex: r`\frac{240\,000}{1\,200\,000} \cdot 100 = 20\,\%` },
    ],
  },
  {
    id: "e6-amplitud",
    lesson: "producto-ciclo-vida",
    q: "Una marca vende 5 tipos de yogur, 3 de queso y 2 de leche. ¿Qué amplitud tiene su gama?",
    options: ["10", "5", "3", "2"],
    answer: 2,
    steps: [
      { say: "La amplitud es el número de líneas de producto:", tex: renglones("yogur; queso; leche") },
      { say: "Los tipos de cada línea dan la profundidad:", tex: r`5;\quad 3;\quad 2` },
    ],
  },
  {
    id: "e6-madurez",
    lesson: "producto-ciclo-vida",
    q: "Las ventas de un producto son altas y casi iguales desde hace tres años, y hay muchos competidores. ¿En qué fase está?",
    options: ["Madurez", "Introducción", "Crecimiento", "Declive"],
    answer: 0,
    steps: [
      { say: "Miramos hacia dónde van las ventas:", tex: renglones("ni suben ni bajan") },
      { say: "Y si son muchas o pocas:", tex: renglones("altas: ya ha crecido") },
    ],
  },
  {
    id: "e6-perdidas-inicio",
    lesson: "producto-ciclo-vida",
    q: "¿Por qué suele haber pérdidas en la fase de introducción?",
    options: ["Porque los competidores bajan los precios", "Porque los clientes se han cansado del producto", "Porque hay demasiadas variantes en la gama", "Porque ya se ha pagado el desarrollo y se vende poco"],
    answer: 3,
    steps: [
      { say: "Al salir al mercado ya hay gastos hechos:", tex: renglones("diseño; pruebas; lanzamiento") },
      { say: "Y pocos ingresos para compensarlos:", tex: renglones("ingresos < gastos") },
    ],
  },
  {
    id: "e6-margen",
    lesson: "precio",
    q: "Fabricar una mochila cuesta 24 € por unidad. Si se quiere un margen del 25 % sobre el coste, ¿a qué precio se vende?",
    options: ["32 €", "49 €", "30 €", "26,50 €"],
    answer: 2,
    steps: [
      { say: "Calculamos el margen, que es una parte del coste:", tex: r`24 \cdot 0{,}25 = 6 \text{ €}` },
      { say: "Lo sumamos al coste:", tex: r`P = 24 + 6 = 30 \text{ €}` },
    ],
  },
  {
    id: "e6-descremacion",
    lesson: "precio",
    q: "Unas gafas de realidad virtual muy innovadoras salen a 1500 €, y la empresa piensa ir bajando el precio. ¿Qué estrategia es?",
    options: ["Penetración", "Precio cautivo", "Líder en pérdidas", "Descremación"],
    answer: 3,
    steps: [
      { say: "El precio de salida es alto:", tex: renglones("primero, quien paga más") },
      { say: "Y baja después, para llegar a otros clientes:", tex: renglones("alto; medio; bajo") },
    ],
  },
  {
    id: "e6-limites",
    lesson: "precio",
    q: "Al fijar un precio, ¿qué marcan el coste y la demanda?",
    options: ["El coste, el mínimo; la demanda, el máximo", "El coste, el máximo; la demanda, el mínimo", "Los dos marcan el mínimo", "Solo cuenta el precio de la competencia"],
    answer: 0,
    steps: [
      { say: "Por debajo del coste se pierde en cada unidad:", tex: renglones("precio < coste: pérdida") },
      { say: "Por encima de lo que el cliente acepta, no se vende:", tex: renglones("precio > lo que pagaría: sin ventas") },
    ],
  },
  {
    id: "e6-intensiva",
    lesson: "distribucion",
    q: "Una operadora de telefonía permite recargar las tarjetas de prepago en sus tiendas, en quioscos, en supermercados y en muchos otros sitios. ¿Qué distribución sigue?",
    options: ["Exclusiva", "Intensiva", "Selectiva", "Agresiva"],
    answer: 1,
    steps: [
      { say: "Miramos en cuántos puntos de venta está:", tex: renglones("todos los posibles") },
      { say: "Lo comparamos con las otras dos coberturas:", tex: renglones("selectiva: unos elegidos", "exclusiva: uno por zona") },
    ],
  },
  {
    id: "e6-canal-directo",
    lesson: "distribucion",
    q: "¿Cuál de estos canales es directo?",
    options: ["Una fábrica de galletas que vende a un supermercado", "Una bodega que vende a un mayorista", "Una marca de ropa que vende en su propia web", "Una editorial que vende a librerías"],
    answer: 2,
    steps: [
      { say: "En un canal directo no hay ninguna empresa en medio:", tex: renglones("productor; cliente final") },
      { say: "En los otros tres sí la hay:", tex: renglones("supermercado; mayorista; librería") },
    ],
  },
  {
    id: "e6-comunicacion",
    lesson: "comunicacion",
    q: "¿Qué afirmación sobre las herramientas de comunicación comercial es correcta?",
    options: ["La publicidad es un diálogo con el cliente y sube las ventas al instante", "Las relaciones públicas van en un solo sentido, de la empresa al público", "La promoción es un diálogo cuyo efecto tarda mucho en llegar a las ventas", "La fuerza de ventas dialoga con el cliente y busca que compre en ese momento"],
    answer: 3,
    steps: [
      { say: "Miramos primero si el cliente puede responder:", tex: renglones("un sentido: publicidad; promoción", "dos: relaciones públicas; fuerza de ventas") },
      { say: "Después, cuándo se nota en las ventas:", tex: renglones("pronto: promoción; fuerza de ventas", "tarde: publicidad; relaciones públicas") },
    ],
  },
  {
    id: "e6-promocion",
    lesson: "comunicacion",
    q: "Una marca regala una taza a quien compre dos paquetes de café esta semana. ¿Qué herramienta usa?",
    options: ["Promoción", "Publicidad", "Relaciones públicas", "Marketing directo"],
    answer: 0,
    steps: [
      { say: "Hay un incentivo para comprar un producto concreto:", tex: renglones("regalo: una taza") },
      { say: "Y caduca pronto, para que se compre ya:", tex: renglones("solo esta semana") },
    ],
  },
];

import { renglones } from "@/components/lesson/notebook/uni-inf/tema4";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 3. Entorno y estrategia: entorno, cinco fuerzas, barreras, DAFO, crecimiento y estrategias competitivas. */
export const TEMA_3: TestQuestion[] = [
  {
    id: "e3-planta",
    lesson: "entorno-general-especifico",
    q: "Una multinacional abre una planta en un municipio. ¿Qué afirmación es correcta?",
    options: [
      "La normativa para instalar cualquier empresa es entorno específico, y los competidores, entorno general",
      "La normativa para instalar cualquier empresa es entorno general, y los competidores, entorno específico",
      "La normativa para instalar cualquier empresa y los competidores son entorno específico",
      "La normativa para instalar cualquier empresa y los competidores son entorno general",
    ],
    answer: 1,
    steps: [
      { say: "La normativa obliga a empresas de todos los sectores:", tex: renglones("todas: entorno general") },
      { say: "Los competidores solo cuentan para quien tiene esa actividad, estén dentro o fuera del municipio:", tex: renglones("su sector: entorno específico") },
    ],
  },
  {
    id: "e3-factor",
    lesson: "entorno-general-especifico",
    q: "La población de un país envejece y se venden menos juguetes. ¿Qué tipo de factor del entorno general es?",
    options: ["Económico", "Político-legal", "Tecnológico", "Sociocultural"],
    answer: 3,
    steps: [
      { say: "La causa es cómo es la población:", tex: renglones("edad: demografía") },
      { say: "La demografía, las costumbres y el nivel de estudios van en el mismo grupo:", tex: renglones("factores socioculturales") },
    ],
  },
  {
    id: "e3-sustitutivo",
    lesson: "cinco-fuerzas",
    q: "Una empresa vende relojes de pulsera baratos. ¿Cuál de estos es un producto sustitutivo?",
    options: ["El teléfono móvil, que también da la hora", "Otra marca de relojes de pulsera baratos", "La pila que lleva el reloj", "La relojería que los vende"],
    answer: 0,
    steps: [
      { say: "Un sustitutivo cubre la misma necesidad con otra tecnología:", tex: renglones("saber la hora") },
      { say: "Se busca otro producto que haga eso:", tex: renglones("reloj o móvil") },
    ],
  },
  {
    id: "e3-poder",
    lesson: "cinco-fuerzas",
    q: "¿En qué caso tienen más poder de negociación los clientes?",
    options: ["Son muchos y cada uno compra poco", "El producto es único y nadie más lo hace", "Son pocos, compran mucho y cambian sin coste", "Cambiar de proveedor les cuesta mucho dinero"],
    answer: 2,
    steps: [
      { say: "Si uno de los pocos clientes se va, el vendedor lo nota mucho:", tex: renglones("pocos y grandes") },
      { say: "Y la amenaza de irse es creíble si no le cuesta nada:", tex: renglones("coste de cambio bajo") },
    ],
  },
  {
    id: "e3-rivalidad",
    lesson: "cinco-fuerzas",
    q: "¿Qué situación hace que la rivalidad de un sector sea más alta?",
    options: ["La demanda crece mucho cada año", "Muchas empresas venden lo mismo en un mercado parado", "Cada empresa vende un producto muy distinto", "Dejar el sector es fácil y barato"],
    answer: 1,
    steps: [
      { say: "Si los productos son iguales, se compite por el precio:", tex: renglones("mismo producto: guerra de precios") },
      { say: "Y si el mercado no crece, para vender más hay que quitar clientes a otra:", tex: renglones("mercado parado: más pelea") },
    ],
  },
  {
    id: "e3-concesion",
    lesson: "barreras-entrada-salida",
    q: "Una compañía de autobuses renueva la concesión de una ruta y la tendrá en exclusiva varios años más. Para las demás compañías, esto es:",
    options: ["Un producto sustitutivo", "Un aumento de la rivalidad en la ruta", "Una barrera de salida, por ser un activo específico", "Una barrera de entrada en ese trayecto"],
    answer: 3,
    steps: [
      { say: "La exclusiva la da la Administración y deja fuera a las demás:", tex: renglones("concesión: solo una empresa") },
      { say: "Lo que impide llegar a un mercado tiene nombre:", tex: renglones("barrera de entrada legal") },
    ],
  },
  {
    id: "e3-especifico",
    lesson: "barreras-entrada-salida",
    q: "¿Cuál de estos es un activo específico?",
    options: ["Un horno que solo sirve para fundir vidrio", "Una furgoneta de reparto", "El dinero de la cuenta del banco", "Un ordenador portátil"],
    answer: 0,
    steps: [
      { say: "Un activo es específico si pierde mucho valor al usarlo en otra actividad:", tex: renglones("otro uso: poco valor") },
      { say: "Se piensa a quién se le podría vender:", tex: renglones("horno: solo a otra vidriera") },
    ],
  },
  {
    id: "e3-escala",
    lesson: "barreras-entrada-salida",
    q: "Una fábrica tiene 50 000 € de costes fijos al año y 6 € de coste variable por unidad. ¿Cuánto baja el coste de cada unidad si pasa de hacer 5000 a hacer 10 000?",
    options: ["10 €", "No baja, porque los costes fijos no cambian", "5 €", "11 €"],
    answer: 2,
    steps: [
      { say: "Con 5000 unidades, cada una cuesta:", tex: r`\dfrac{50\,000}{5000} + 6 = 16\ \text{€}` },
      { say: "Con 10 000:", tex: r`\dfrac{50\,000}{10\,000} + 6 = 11\ \text{€}` },
      { say: "La diferencia es la economía de escala:", tex: r`16 - 11 = 5\ \text{€}` },
    ],
  },
  {
    id: "e3-dafo",
    lesson: "dafo-niveles-estrategia",
    q: "En el DAFO de una fábrica de paneles solares, el Estado anuncia ayudas para instalarlos. Esto es:",
    options: ["Una fortaleza", "Una oportunidad", "Una debilidad", "Una amenaza"],
    answer: 1,
    steps: [
      { say: "La decisión la toma el Estado, no la fábrica:", tex: renglones("externo: oportunidad o amenaza") },
      { say: "Y le conviene, porque venderá más:", tex: renglones("externo y a favor") },
    ],
  },
  {
    id: "e3-interno",
    lesson: "dafo-niveles-estrategia",
    q: "¿Qué dos partes del DAFO describen la situación interna de la empresa?",
    options: ["Debilidades y fortalezas", "Amenazas y oportunidades", "Debilidades y amenazas", "Fortalezas y oportunidades"],
    answer: 0,
    steps: [
      { say: "Interno es lo que la empresa puede cambiar por sí misma:", tex: renglones("empleados; máquinas; marca") },
      { say: "Lo suyo puede ir en contra o a favor:", tex: renglones("en contra: debilidad", "a favor: fortaleza") },
    ],
  },
  {
    id: "e3-nivel",
    lesson: "dafo-niveles-estrategia",
    q: "Un grupo que fabrica muebles decide entrar también en el negocio de los hoteles. ¿De qué nivel es esa decisión?",
    options: ["Funcional", "Competitiva", "Operativa", "Corporativa"],
    answer: 3,
    steps: [
      { say: "No se decide cómo ganar a otras fábricas de muebles, sino dónde estar:", tex: renglones("¿en qué negocios?") },
      { say: "Esa pregunta la responde la dirección de todo el grupo:", tex: renglones("dirección general: corporativa") },
    ],
  },
  {
    id: "e3-valor",
    lesson: "dafo-niveles-estrategia",
    q: "En la cadena de valor de una fábrica de galletas, ¿cuál es una actividad de apoyo?",
    options: ["Hornear las galletas", "Repartirlas a los supermercados", "Seleccionar y formar al personal", "Atender las reclamaciones"],
    answer: 2,
    steps: [
      { say: "Las primarias siguen a la galleta hasta el cliente:", tex: renglones("hornear; repartir; atender") },
      { say: "Las de apoyo sirven a todas ellas:", tex: renglones("personal; tecnología; compras") },
    ],
  },
  {
    id: "e3-atras",
    lesson: "integracion-vertical",
    q: "¿Cuál de estos casos es una integración vertical hacia atrás (aguas arriba)?",
    options: ["Una universidad crea un laboratorio farmacéutico", "Una distribuidora de combustible compra un fabricante de coches", "Una empresa textil compra plantaciones de algodón", "Una operadora de telefonía compra una constructora"],
    answer: 2,
    steps: [
      { say: "Hacia atrás es hacer lo que hacía el proveedor, así que se mira la cadena del producto:", tex: renglones("algodón, tela, ropa, tienda") },
      { say: "Solo una de las cuatro se mueve hacia su materia prima:", tex: renglones("de la ropa al algodón") },
    ],
  },
  {
    id: "e3-adelante",
    lesson: "integracion-vertical",
    q: "Un fabricante de electrónica que vendía a través de grandes almacenes abre su propia red de tiendas. Esto es:",
    options: ["Integración vertical hacia delante", "Integración vertical hacia atrás", "Diversificación no relacionada", "Subcontratación"],
    answer: 0,
    steps: [
      { say: "Se sitúa la fase nueva en la cadena:", tex: renglones("componentes, fábrica, tienda, cliente") },
      { say: "La tienda va después de la fábrica, más cerca del cliente:", tex: renglones("aguas abajo") },
    ],
  },
  {
    id: "e3-subcontratar",
    lesson: "integracion-vertical",
    q: "¿Cuál es una ventaja de subcontratar una fase en vez de integrarla?",
    options: ["Se controla mejor el plazo de entrega", "Se depende menos de otras empresas", "Se asegura el suministro", "Hace falta menos capital y es más fácil cambiar"],
    answer: 3,
    steps: [
      { say: "La fábrica y las máquinas de esa fase las pone la otra empresa:", tex: renglones("menos inversión") },
      { say: "Y si la demanda cambia, basta con cambiar el contrato:", tex: renglones("más flexibilidad") },
    ],
  },
  {
    id: "e3-diversificar",
    lesson: "diversificar-internacionalizar",
    q: "Una empresa de motores de barco empieza a fabricar cortacéspedes de gasolina. ¿Qué tipo de crecimiento es?",
    options: ["Diversificación no relacionada", "Diversificación relacionada por la tecnología", "Integración vertical hacia delante", "Diversificación relacionada por los clientes"],
    answer: 1,
    steps: [
      { say: "Los compradores son distintos, pero la técnica es común:", tex: renglones("los dos llevan motor de gasolina") },
      { say: "Es un negocio nuevo que comparte algo con el anterior:", tex: renglones("relación tecnológica") },
    ],
  },
  {
    id: "e3-conjunta",
    lesson: "diversificar-internacionalizar",
    q: "Para vender en otro país, una empresa crea con una compañía de allí una sociedad nueva, propiedad de las dos. ¿Cómo se llama?",
    options: ["Franquicia", "Contrato de licencia", "Empresa conjunta", "Absorción"],
    answer: 2,
    steps: [
      { say: "Las dos aportan recursos a una tercera empresa:", tex: renglones("A + B crean C") },
      { say: "Y siguen siendo independientes, así que es un acuerdo de cooperación:", tex: renglones("A; B; C") },
    ],
  },
  {
    id: "e3-innovacion",
    lesson: "costes-diferenciacion",
    q: "Una empresa puede dirigir su I+D a innovar en procesos o en productos. En general:",
    options: [
      "Para diferenciarse conviene más la innovación de producto",
      "Para diferenciarse conviene más la innovación de proceso",
      "Para liderar en costes conviene más la innovación de producto",
      "El tipo de innovación no influye en la estrategia",
    ],
    answer: 0,
    steps: [
      { say: "La de proceso cambia cómo se fabrica, y abarata:", tex: renglones("proceso: liderazgo en costes") },
      { say: "La de producto da algo que las demás no tienen:", tex: renglones("producto: diferenciación") },
    ],
  },
  {
    id: "e3-riesgo",
    lesson: "costes-diferenciacion",
    q: "¿Cuál es el riesgo típico de la estrategia de diferenciación?",
    options: ["Que haya que producir a gran escala", "Que otras empresas la imiten", "Que la planta sea demasiado rígida", "Que el precio sea el más bajo del mercado"],
    answer: 1,
    steps: [
      { say: "El cliente paga más porque el producto es único:", tex: renglones("único: precio más alto") },
      { say: "Si aparecen copias, ese motivo desaparece:", tex: renglones("copias: ya no es único") },
    ],
  },
];

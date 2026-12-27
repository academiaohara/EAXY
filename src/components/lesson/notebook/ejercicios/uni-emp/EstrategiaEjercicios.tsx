"use client";

import { DafoFigure } from "../../uni-emp/C04Dafo";
import { CadenaFigure } from "../../uni-emp/C05Integracion";
import { FuerzasFigure } from "../../uni-emp/C02Fuerzas";
import { renglones } from "../../uni-emp/tema3";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Empresa; Tema 3 Entorno y estrategia: ejercicios agrupados por tipo de pregunta. Los que llevan `source` son
 * de un examen final, sin decir de dónde. Dudas en `src/lib/tutor/dudas/uni-emp3.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const ENTORNO = "Entorno y cinco fuerzas";
const BARRERAS = "Barreras y coste por unidad";
const DAFO = "DAFO y niveles";
const CRECER = "Integrarse, diversificar y salir fuera";
const COMPETIR = "Costes o diferenciación";
const VF = "Verdadero o falso";

export const EXERCISES: ExerciseSpec[] = [
  // ── Entorno y cinco fuerzas ─────────────────────────────────────────────
  {
    title: "Una planta nueva en otro municipio",
    level: "basico",
    lesson: 1,
    kind: ENTORNO,
    source: "Examen final",
    statement: "Una multinacional va a abrir una planta en un municipio. Tiene en cuenta dos cosas: la normativa municipal para instalar cualquier tipo de empresa y los competidores de su actividad, que están dentro y fuera del municipio. ¿Qué parte es entorno general y qué parte es entorno específico?",
    steps: [
      s(renglones("normativa: cualquier empresa"), "Miramos a quién afecta la normativa: a una fábrica, a un bar y a un taller por igual."),
      s(renglones("todas las empresas: entorno general"), "Lo que afecta a todas las empresas de una zona es macroentorno. Es un factor político-legal."),
      s(renglones("competidores: su misma actividad"), "Miramos ahora a los competidores: solo le importan a quien vende lo mismo."),
      s(renglones("su sector: entorno específico"), "Es microentorno. No cambia nada que estén dentro o fuera del municipio."),
    ],
    answer: "La normativa, entorno general; los competidores, entorno específico",
  },
  {
    title: "Cinco noticias para una cafetería",
    level: "basico",
    lesson: 1,
    kind: ENTORNO,
    statement: "Di qué tipo de factor del entorno general es cada noticia para una cafetería: a) sube el salario mínimo; b) los precios suben un 6 % en un año; c) cada vez más gente desayuna fuera de casa; d) aparece un sistema de pago con el móvil sin comisiones; e) hay que separar y pagar la recogida de residuos.",
    steps: [
      s(renglones("a) lo fija el Estado: político-legal"), "Es una norma laboral que obliga a todas las empresas."),
      s(renglones("b) inflación: económico"), "Es una variable de toda la economía: cambia lo que la gente puede comprar."),
      s(renglones("c) costumbre: sociocultural"), "Es una forma de vida nueva, no una ley ni un precio."),
      s(renglones("d) técnica nueva: tecnológico"), "Está al alcance de cualquier negocio."),
      s(renglones("e) residuos: medioambiental"), "Aunque llegue como norma, lo que regula es el impacto ecológico. También valdría señalar su lado legal."),
    ],
    answer: "a) Político-legal; b) económico; c) sociocultural; d) tecnológico; e) medioambiental",
  },
  {
    title: "Las cinco fuerzas de una aerolínea",
    level: "medio",
    lesson: 2,
    kind: ENTORNO,
    statement: "Una aerolínea hace vuelos cortos dentro de un país. En su sector pasa esto: hay cuatro aerolíneas con billetes casi iguales; otra, extranjera, pide permiso para volar; el tren rápido tarda lo mismo de centro a centro; los viajeros comparan precios en un minuto; solo hay dos fabricantes de aviones. Asigna cada hecho a su fuerza y di si el sector es atractivo.",
    steps: [
      s(renglones("cuatro iguales: rivalidad alta"), "Empezamos por el centro: las que ya compiten venden casi lo mismo, así que pelean por precio."),
      s(renglones("extranjera: competidor potencial", "tren rápido: sustitutivo"), "Seguimos con las amenazas. La extranjera aún no está; el tren hace la misma función con otra técnica."),
      s(renglones("viajeros: cambiar no cuesta nada", "fabricantes: solo dos"), "Vemos quién aprieta al negociar: los clientes se van con facilidad y los proveedores son pocos y grandes."),
      { tex: renglones("cinco fuerzas intensas: poco margen"), say: "Juntamos las cinco. Todas empujan contra el margen.", fig: { from: 0 } },
    ],
    answer: "Las cinco fuerzas son intensas: es un sector poco atractivo",
  },
  {
    title: "¿Quién tiene el poder?",
    level: "medio",
    lesson: 2,
    kind: ENTORNO,
    statement: "Di quién tiene más poder de negociación y por qué: a) una fábrica de patatas fritas vende el 70 % de su producción a una sola cadena de supermercados; b) una clínica usa un aparato que solo repara su fabricante; c) una frutería compra a cualquiera de los 40 mayoristas del mercado.",
    steps: [
      s(renglones("70 % a un cliente: manda la cadena"), "a) Si la cadena se va, la fábrica pierde casi todo. La cadena tiene otras marcas donde elegir."),
      s(renglones("un solo proveedor: manda el fabricante"), "b) La clínica no puede cambiar sin comprar otro aparato: su coste de cambio es alto."),
      s(renglones("40 iguales: manda la frutería"), "c) Los mayoristas ofrecen lo mismo y cambiar no cuesta nada."),
    ],
    answer: "a) El cliente; b) el proveedor; c) la frutería, como cliente",
  },
  // ── Barreras ────────────────────────────────────────────────────────────
  {
    title: "La ruta de autobús en exclusiva",
    level: "basico",
    lesson: 3,
    kind: BARRERAS,
    source: "Examen final",
    statement: "Una empresa de autobuses renueva la concesión de la ruta entre dos ciudades y la tendrá en exclusiva ocho años más. ¿Qué supone eso para las demás compañías de autobuses? ¿Es un activo específico?",
    steps: [
      s(renglones("concesión: permiso público en exclusiva"), "Vemos qué ha conseguido: el derecho a ser la única en esa ruta."),
      s(renglones("las demás: no pueden entrar"), "Miramos desde el lado de las otras: aunque tengan autobuses y conductores, la ley no las deja."),
      s(renglones("barrera de entrada legal"), "Es una barrera de entrada en ese trayecto, y de tipo legal."),
      s(renglones("activo específico: máquina sin otro uso"), "No es lo mismo que un activo específico, que dificulta salir a la empresa que ya está dentro."),
    ],
    answer: "Una barrera de entrada legal; no es un activo específico",
  },
  {
    title: "Seis barreras",
    level: "basico",
    lesson: 3,
    kind: BARRERAS,
    statement: "Di si es barrera de entrada legal, de entrada económica o de salida: a) una patente sobre un motor; b) levantar una red de antenas cuesta mil millones; c) una mina no se puede usar para otra cosa; d) los clientes solo confían en la marca de siempre; e) cerrar obliga a pagar indemnizaciones muy altas; f) hace falta una licencia para abrir una farmacia.",
    steps: [
      s(renglones("a) patente; f) licencia: legales"), "Apartamos las que ponen la ley o la Administración."),
      s(renglones("b) capital; d) marca: económicas"), "Buscamos las que no prohíben entrar, pero hacen que cueste mucho."),
      s(renglones("c) activo específico: de salida"), "La mina solo sirve para ese mineral: si cerramos, perdemos casi todo lo invertido."),
      s(renglones("e) indemnizaciones: de salida"), "Marcharse tiene un coste, así que se sigue aunque se gane poco."),
    ],
    answer: "Legales, a y f; económicas, b y d; de salida, c y e",
  },
  {
    title: "Una fábrica grande y una pequeña",
    level: "medio",
    lesson: 3,
    kind: BARRERAS,
    statement: "Hacer sillas tiene unos costes fijos de 120 000 € al año y 15 € de coste variable por silla. Una empresa instalada hace 40 000 sillas al año; una nueva haría 5000. ¿Cuánto le cuesta cada silla a cada una? ¿Qué barrera aparece?",
    steps: [
      s(r`C_{me} = \dfrac{C_f}{Q} + C_{vu}`, "Escribimos el coste por unidad: la parte de los costes fijos y el coste variable unitario."),
      s(r`C_{me} = \dfrac{120\,000}{40\,000} + 15 = 3 + 15 = 18\ \text{€}`, "Lo calculamos para la instalada."),
      s(r`C_{me} = \dfrac{120\,000}{5000} + 15 = 24 + 15 = 39\ \text{€}`, "Y para la nueva. Los mismos costes fijos se reparten entre muchas menos sillas."),
      s(r`39 - 18 = 21\ \text{€ más por silla}`, "Comparamos: la nueva no puede igualar el precio de la otra sin perder dinero."),
    ],
    answer: "18 € y 39 €; barrera de entrada económica por economías de escala",
  },
  {
    title: "¿Cuánto hay que vender para entrar?",
    level: "medio",
    lesson: 3,
    kind: BARRERAS,
    statement: "El precio de mercado de una bombilla es 5 €. Una fábrica nueva tendría 90 000 € de costes fijos al año y 2 € de coste variable por bombilla. a) ¿Cuántas tiene que vender para no perder? b) Las instaladas bajan el precio a 4 €. ¿Cuántas necesita ahora?",
    steps: [
      s(r`P = \dfrac{C_f}{Q} + C_{vu} \Rightarrow Q = \dfrac{C_f}{P - C_{vu}}`, "Igualamos el precio al coste por unidad y despejamos la cantidad."),
      s(r`Q = \dfrac{90\,000}{5 - 2} = 30\,000`, "a) Sustituimos con el precio de 5 €. Cada bombilla deja 3 € para pagar los costes fijos."),
      s(r`Q = \dfrac{90\,000}{4 - 2} = 45\,000`, "b) Repetimos con 4 €. Ahora cada una deja solo 2 €."),
      s(r`45\,000 - 30\,000 = 15\,000\ \text{más}`, "Vemos el efecto: al bajar el precio, las instaladas han subido la barrera."),
    ],
    answer: "a) 30 000 bombillas; b) 45 000 bombillas",
  },
  // ── DAFO y niveles ──────────────────────────────────────────────────────
  {
    title: "El DAFO de un gimnasio",
    level: "basico",
    lesson: 4,
    kind: DAFO,
    statement: "Un gimnasio de barrio tiene pocos empleados y una página web lenta. Sus entrenadores son buenos y los socios están contentos. En el barrio va a abrir un gimnasio barato y sube el alquiler del local. Un rival ha cerrado y crece el interés por la salud. Haz su DAFO.",
    steps: [
      s(renglones("dentro: empleados; web; entrenadores; socios"), "Separamos lo que depende del gimnasio."),
      s(renglones("en contra: pocos empleados; web lenta", "a favor: entrenadores; socios contentos"), "Repartimos lo interno: debilidades y fortalezas."),
      s(renglones("fuera: rival nuevo; alquiler; cierre; salud"), "Lo que queda viene del entorno."),
      { tex: renglones("en contra: gimnasio barato; alquiler", "a favor: cierre del rival; interés por la salud"), say: "Repartimos lo externo: amenazas y oportunidades.", fig: { from: 0 } },
    ],
    answer: "D: plantilla y web; A: rival y alquiler; F: entrenadores y socios; O: cierre y salud",
  },
  {
    title: "¿Qué nivel de estrategia es?",
    level: "medio",
    lesson: 4,
    kind: DAFO,
    statement: "Un grupo tiene una marca de yogures y una de zumos. Di de qué nivel es cada decisión: a) comprar una empresa de helados; b) vender los zumos más baratos que nadie; c) anunciar los yogures solo por Internet; d) dejar el negocio de los zumos; e) contratar a los operarios con turnos de noche.",
    steps: [
      s(renglones("a) y d): en qué negocios estar"), "Entrar o salir de un negocio afecta a todo el grupo: es estrategia corporativa."),
      s(renglones("b): cómo ganar a los rivales"), "Decide cómo compite un negocio concreto, el de los zumos: es competitiva."),
      s(renglones("c): marketing; e): personal"), "Son decisiones de un departamento: es estrategia funcional."),
    ],
    answer: "Corporativa, a y d; competitiva, b; funcional, c y e",
  },
  {
    title: "La cadena de valor de una tienda en línea",
    level: "medio",
    lesson: 4,
    kind: DAFO,
    statement: "Una tienda de zapatillas por Internet hace esto: recibe y ordena los pares; prepara cada pedido; lo envía a casa; se anuncia en redes; gestiona devoluciones; negocia con los fabricantes; programa su propia aplicación; selecciona al personal. Separa las actividades primarias y las de apoyo.",
    steps: [
      s(renglones("recibir; preparar; enviar"), "Seguimos el camino del producto: entrada, preparación y salida. Son primarias."),
      s(renglones("anunciar; gestionar devoluciones"), "Añadimos ventas y servicio posventa, que también tratan con el cliente. Son primarias."),
      s(renglones("compras; tecnología; personal"), "Nos quedan las que sirven a todas las demás: son de apoyo."),
    ],
    answer: "Primarias, las cinco primeras; de apoyo, negociar, programar y seleccionar",
  },
  // ── Crecer ──────────────────────────────────────────────────────────────
  {
    title: "¿Cuál es integración hacia atrás?",
    level: "basico",
    lesson: 5,
    kind: CRECER,
    source: "Examen final",
    statement: "¿Cuál de estos casos es una integración vertical hacia atrás, o aguas arriba? a) Una universidad crea laboratorios farmacéuticos; b) una empresa textil compra plantaciones de algodón; c) una distribuidora de combustible compra un fabricante de coches; d) una operadora de telefonía compra una constructora.",
    steps: [
      s(renglones("hacia atrás: hacer lo del proveedor"), "Recordamos qué buscamos: una fase anterior de la misma cadena."),
      s(renglones("universidad; telefonía: otro negocio"), "Descartamos a) y d): lo que compran o crean no es una fase de su producto. Es diversificar."),
      s(renglones("coches: usan combustible, no lo producen"), "Descartamos c): el fabricante de coches no le vende el combustible."),
      { tex: renglones("algodón, tela, ropa, tienda"), say: "Vemos la cadena de b): el algodón va antes que la ropa. La empresa se acerca a la materia prima.", fig: { from: 0 } },
    ],
    answer: "b) La empresa textil que compra plantaciones de algodón",
  },
  {
    title: "Una bodega que crece",
    level: "medio",
    lesson: 5,
    kind: CRECER,
    statement: "Una bodega compra la uva a agricultores, hace el vino y lo vende a distribuidores. Di qué hace en cada caso: a) compra viñedos; b) abre tiendas propias; c) compra otra bodega; d) encarga el embotellado a otra empresa; e) compra un hotel de playa.",
    steps: [
      s(renglones("uva, vino, distribución, tienda"), "Escribimos la cadena y situamos a la bodega en la segunda fase."),
      s(renglones("a) viñedos: antes, hacia atrás", "b) tiendas: después, hacia delante"), "Estas dos son integración vertical, en sentidos opuestos."),
      s(renglones("c) misma fase: crece a lo ancho"), "Compra a un competidor: no es vertical. Es crecimiento externo en el mismo negocio."),
      s(renglones("d) lo hace otra: subcontrata"), "Saca una fase fuera: es lo contrario de integrar."),
      s(renglones("e) otra cadena: diversificación"), "Un hotel de playa no comparte ni técnica ni clientes con el vino: no es relacionada."),
    ],
    answer: "a) Hacia atrás; b) hacia delante; c) compra horizontal; d) subcontratación; e) diversificación no relacionada",
  },
  {
    title: "Cinco maneras de salir al extranjero",
    level: "medio",
    lesson: 6,
    kind: CRECER,
    statement: "Di qué forma de internacionalización es: a) una quesería envía sus quesos a tres países; b) un laboratorio cobra a otro por dejarle fabricar su medicamento; c) una cadena de peluquerías cede su marca y su método a dueños locales; d) una constructora crea una sociedad con otra del país para hacer un puerto; e) una marca de coches levanta allí su propia fábrica.",
    steps: [
      s(renglones("a) fabrica aquí: exportación"), "Miramos dónde se produce: solo cruza la frontera el producto."),
      s(renglones("b) cede un derecho: licencia", "c) cede el negocio entero: franquicia"), "En las dos produce otro y paga. Distinguimos por lo que se cede."),
      s(renglones("d) sociedad nueva entre dos: conjunta"), "Las dos siguen existiendo y comparten la nueva empresa."),
      s(renglones("e) sola y allí: planta propia"), "Es la que más inversión y más control tiene."),
    ],
    answer: "a) Exportación; b) licencia; c) franquicia; d) empresa conjunta; e) planta propia",
  },
  {
    title: "Dirección y vía de crecimiento",
    level: "reto",
    lesson: 6,
    kind: CRECER,
    statement: "Di hacia dónde crece cada empresa y por qué vía: a) un fabricante de cocinas empieza a hacer lavavajillas en su propia fábrica, que amplía; b) una editorial compra una cadena de librerías; c) dos constructoras se unen solo para hacer una línea de tren; d) un banco se fusiona con otro de otro país.",
    steps: [
      s(renglones("a) producto nuevo, misma técnica y clientes", "amplía lo suyo: interno"), "Es diversificación relacionada, y la paga con sus recursos."),
      s(renglones("b) librería: después de editar", "compra otra: externo"), "Se acerca al lector: es integración vertical hacia delante."),
      s(renglones("c) cooperan sin unirse: acuerdo"), "Cada una sigue siendo independiente. Aquí el enunciado nos da la vía, no una dirección nueva."),
      s(renglones("d) otro país; fusión: externo"), "Es internacionalización, y las dos empresas pasan a ser una."),
    ],
    answer: "a) Diversificación relacionada, interno; b) vertical hacia delante, externo; c) acuerdo; d) internacionalización, externo",
  },
  // ── Competir ────────────────────────────────────────────────────────────
  {
    title: "Dos maneras de orientar el I+D",
    level: "basico",
    lesson: 7,
    kind: COMPETIR,
    source: "Examen final",
    statement: "El I+D de una empresa puede buscar innovación de proceso o innovación de producto. En general, ¿cuál conviene más a quien quiere liderar en costes? ¿Y a quien quiere diferenciarse?",
    steps: [
      s(renglones("proceso: cambia cómo se fabrica"), "Vemos qué consigue la innovación de proceso: el mismo producto con menos gasto."),
      s(renglones("menos coste: liderazgo en costes"), "Es justo lo que necesita quien compite por coste."),
      s(renglones("producto: cambia lo que se vende"), "La de producto da algo nuevo o mejor, que los demás no tienen."),
      s(renglones("producto único: diferenciación"), "Es lo que necesita quien quiere que el cliente pague más."),
    ],
    answer: "Costes, innovación de proceso; diferenciación, innovación de producto",
  },
  {
    title: "Dos lámparas, dos estrategias",
    level: "medio",
    lesson: 7,
    kind: COMPETIR,
    statement: "En un mercado, la lámpara normal se vende a 40 € y cuesta 32 €. La empresa A la hace por 22 € y la vende a 36 €. La empresa B hace una de diseño por 45 € y la vende a 70 €. a) ¿Qué margen tiene cada una por lámpara? b) ¿Qué estrategia sigue? c) Una tercera, C, vende a 36 € la lámpara que le cuesta 32 €. ¿Es líder en costes?",
    steps: [
      s(r`\text{margen} = P - C`, "Restamos al precio el coste de cada lámpara."),
      s(r`\text{mercado: } 40 - 32 = 8\ \text{€}`, "Tomamos como referencia la lámpara normal."),
      s(r`\text{A: } 36 - 22 = 14\ \text{€}`, "A tiene menos coste y menos precio, y gana más: lidera en costes."),
      s(r`\text{B: } 70 - 45 = 25\ \text{€}`, "B gasta más, pero cobra mucho más: se diferencia."),
      s(r`\text{C: } 36 - 32 = 4\ \text{€}`, "C ha bajado el precio sin bajar el coste. Solo ha perdido margen."),
    ],
    answer: "a) A, 14 €; B, 25 €; b) A, costes; B, diferenciación; c) no, su coste es el normal",
  },
  // ── Verdadero o falso ───────────────────────────────────────────────────
  {
    title: "Seis afirmaciones del tema",
    level: "medio",
    lesson: 2,
    kind: VF,
    statement: "Verdadero o falso, y por qué: a) si la demanda crece deprisa, la rivalidad suele ser menor; b) un producto sustitutivo usa la misma tecnología que el original; c) los activos específicos facilitan salir de un sector; d) una amenaza se corrige desde dentro de la empresa; e) subcontratar da más flexibilidad que integrar; f) en la franquicia, el local lo paga siempre el franquiciador.",
    steps: [
      s(renglones("a) hay clientes nuevos para todas"), "Verdadera: no hace falta quitárselos a otra."),
      s(renglones("b) misma función, otra tecnología"), "Falsa: si usara la misma, hablaríamos de un competidor directo."),
      s(renglones("c) sin otro uso, pierden su valor"), "Falsa: son una barrera de salida."),
      s(renglones("d) amenaza: externa", "debilidad: interna"), "Falsa: corregimos las debilidades. De las amenazas solo podemos protegernos."),
      s(renglones("e) cambiar de contrato es más fácil"), "Verdadera: no hay que vender una fábrica para dejarlo."),
      s(renglones("f) franquiciado: pone local y dinero"), "Falsa: lo normal es que lo ponga el franquiciado, que además paga por la marca."),
    ],
    answer: "a) V; b) F; c) F; d) F; e) V; f) F",
  },
];

const Aerolinea: ExerciseFigure = function Aerolinea() {
  return <FuerzasFigure beat={2} />;
};
const Gimnasio: ExerciseFigure = function Gimnasio() {
  return <DafoFigure beat={1} />;
};
const Cadena: ExerciseFigure = function Cadena() {
  return <CadenaFigure beat={1} />;
};
const DIBUJOS: Record<string, ExerciseFigure> = {
  "Las cinco fuerzas de una aerolínea": Aerolinea,
  "El DAFO de un gimnasio": Gimnasio,
  "¿Cuál es integración hacia atrás?": Cadena,
};

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function EstrategiaEjercicios() {
  return <ExerciseNotebook id="emp3-ejercicios" title="Entorno y estrategia" level="Empresa; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}

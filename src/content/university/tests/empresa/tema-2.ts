import { renglones } from "@/components/lesson/notebook/uni-emp/tema2";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 2. La empresa y sus tipos: sistema, objetivos, clasificación y formas jurídicas con la legislación vigente. */
export const TEMA_2: TestQuestion[] = [
  {
    id: "e2-abierto",
    lesson: "empresa-sistema",
    q: "¿Por qué se dice que la empresa es un sistema abierto?",
    options: ["Porque cualquiera puede comprar una parte", "Porque persigue un objetivo", "Porque intercambia bienes, dinero e información con su entorno", "Porque sus departamentos no dependen unos de otros"],
    answer: 2,
    steps: [
      { say: "Un sistema es un conjunto de partes relacionadas:", tex: renglones("compras; producción; ventas; finanzas") },
      { say: "Es abierto si algo cruza su frontera en los dos sentidos:", tex: renglones("entra: material y cobros", "sale: producto y pagos") },
    ],
  },
  {
    id: "e2-subsistema",
    lesson: "empresa-sistema",
    q: "Una fábrica de juguetes negocia un préstamo con un banco. ¿A qué subsistema pertenece esa tarea?",
    options: ["Al financiero", "Al real", "Al directivo", "Al comercial"],
    answer: 0,
    steps: [
      { say: "Se mira qué mueve la tarea:", tex: renglones("préstamo: dinero") },
      { say: "Captar dinero y decidir dónde colocarlo van juntos:", tex: renglones("financiación; inversión") },
    ],
  },
  {
    id: "e2-flujo-real",
    lesson: "empresa-sistema",
    q: "Para una panadería, ¿cuál es un flujo real de salida?",
    options: ["El pago de la harina", "La harina que compra", "El cobro del pan", "El pan que vende"],
    answer: 3,
    steps: [
      { say: "Los flujos reales son de bienes y servicios, no de dinero:", tex: renglones("reales: harina; pan") },
      { say: "Y se mira en qué sentido cruzan la puerta:", tex: renglones("harina: entra", "pan: sale") },
    ],
  },
  {
    id: "e2-valor",
    lesson: "objetivos-responsabilidad",
    q: "Según el enfoque de creación de valor, ¿cuál es el objetivo de la empresa?",
    options: ["Que el empresario gane lo máximo", "Aumentar la riqueza conjunta de todos los participantes", "Hacer lo que quiera el grupo con más poder", "Vender más que la competencia"],
    answer: 1,
    steps: [
      { say: "Cada enfoque responde de una forma a quién fija el objetivo:", tex: renglones("clásico: el empresario", "grupos de interés: el que más poder tiene") },
      { say: "El de creación de valor mira la suma, y no la parte de uno:", tex: renglones("riqueza de todos: máxima") },
    ],
  },
  {
    id: "e2-stakeholders",
    lesson: "objetivos-responsabilidad",
    q: "Una empresa socialmente responsable considera que ÚNICAMENTE son grupos de interés relevantes:",
    options: ["Los empleados, los directivos y los propietarios", "Los clientes y los proveedores", "Las administraciones públicas y las comunidades locales", "Ninguna de las otras listas está completa por sí sola"],
    answer: 3,
    steps: [
      { say: "Un grupo de interés es cualquiera al que afecta la empresa, de dentro o de fuera:", tex: renglones("internos: dueños; directivos; empleados", "externos: clientes; vecinos; Administración…") },
      { say: "Con la palabra «únicamente», cada lista deja fuera a alguno:", tex: renglones("lista parcial + únicamente: falso") },
    ],
  },
  {
    id: "e2-rsc",
    lesson: "objetivos-responsabilidad",
    q: "¿Cuál de estas acciones es un ejemplo de responsabilidad social corporativa?",
    options: ["Reducir el ruido de una nave por debajo de lo que exige la norma", "Pagar el impuesto de sociedades en plazo", "Bajar los precios para quitar clientes a un rival", "Dar de alta en la Seguridad Social a la plantilla"],
    answer: 0,
    steps: [
      { say: "Cumplir la ley es obligatorio para todas:", tex: renglones("impuestos; altas: obligación") },
      { say: "La RSC añade compromisos voluntarios con las personas o el entorno:", tex: renglones("menos ruido del exigido: compromiso") },
    ],
  },
  {
    id: "e2-pymes",
    lesson: "clasificar-empresas",
    q: "Si se observa el conjunto de las empresas españolas, casi todas:",
    options: ["Pertenecen al sector primario", "Son micro, pequeñas y medianas", "Son sociedades anónimas", "Son de propiedad pública"],
    answer: 1,
    steps: [
      { say: "Las grandes tienen 250 empleados o más, o cifras muy altas. Son muy pocas:", tex: renglones("grandes: menos del 1 %") },
      { say: "El resto son pymes, la mayoría sin asalariados:", tex: renglones("pymes: más del 99 %") },
    ],
  },
  {
    id: "e2-mediana",
    lesson: "clasificar-empresas",
    q: "Una empresa tiene 80 empleados, factura 55 millones de euros y su balance es de 30 millones. ¿Qué tamaño tiene?",
    options: ["Grande, porque factura más de 50 millones", "Pequeña, porque tiene menos de 100 empleados", "Mediana, porque cumple empleados y balance", "No se puede saber sin conocer el beneficio"],
    answer: 2,
    steps: [
      { say: "La plantilla la saca de pequeña y cabe en mediana:", tex: r`50 \le 80 < 250` },
      { say: "De los dos límites de dinero basta con cumplir uno:", tex: r`55 > 50;\quad 30 \le 43` },
    ],
  },
  {
    id: "e2-construccion",
    lesson: "clasificar-empresas",
    q: "¿A qué sector pertenece una empresa que construye viviendas?",
    options: ["Secundario", "Terciario", "Primario", "Depende de si las vende o las alquila"],
    answer: 0,
    steps: [
      { say: "Se mira qué hace con los bienes:", tex: renglones("ladrillo y cemento: edificio") },
      { say: "Transformar materiales es propio de la industria y la construcción:", tex: renglones("transforma: secundario") },
    ],
  },
  {
    id: "e2-mixta",
    lesson: "clasificar-empresas",
    q: "El 30 % del capital de una aerolínea es del Estado y el resto, de inversores particulares. Según su propiedad, es una empresa:",
    options: ["Privada, porque los particulares tienen la mayoría", "Pública, porque participa el Estado", "Cooperativa, porque tiene varios dueños", "Mixta, porque hay capital público y privado"],
    answer: 3,
    steps: [
      { say: "Se mira de quién es el capital:", tex: r`30\,\% + 70\,\% = 100\,\%` },
      { say: "Hay de los dos tipos, y no hace falta que sea a medias:", tex: renglones("público + privado") },
    ],
  },
  {
    id: "e2-sin-minimo",
    lesson: "empresario-individual-sl",
    q: "¿Cuál de estas formas jurídicas no exige ningún capital mínimo legal, ni siquiera simbólico?",
    options: ["La sociedad limitada laboral", "El empresario individual", "La sociedad anónima unipersonal", "La sociedad limitada"],
    answer: 1,
    steps: [
      { say: "Toda sociedad anónima, también con un solo socio, necesita:", tex: renglones("60 000 €") },
      { say: "Las limitadas, laborales o no, piden hoy un mínimo simbólico:", tex: renglones("1 €") },
      { say: "Quien trabaja en su propio nombre no crea una sociedad:", tex: renglones("sin capital social") },
    ],
  },
  {
    id: "e2-sl",
    lesson: "empresario-individual-sl",
    q: "¿Qué caracteriza a una sociedad de responsabilidad limitada?",
    options: ["Su capital está dividido en acciones", "Sus socios responden con todos sus bienes", "Puede constituirse con un solo socio", "Necesita al menos 60 000 € de capital"],
    answer: 2,
    steps: [
      { say: "El capital se divide en participaciones y el socio arriesga lo aportado:", tex: renglones("SL: participaciones; limitada") },
      { say: "La ley no pide más de un socio:", tex: renglones("1 socio: SLU") },
    ],
  },
  {
    id: "e2-deudas",
    lesson: "empresario-individual-sl",
    q: "El negocio de una empresaria individual cierra con 70 000 € de deudas y bienes por 45 000 €. ¿Qué pasa con lo que falta?",
    options: ["Lo paga ella con sus bienes personales", "No se paga, porque su responsabilidad es limitada", "Lo paga ella, pero solo hasta 3000 €", "Lo asume el Estado"],
    answer: 0,
    steps: [
      { say: "Primero responden los bienes del negocio:", tex: r`70\,000 - 45\,000 = 25\,000\ \text{€}` },
      { say: "La ley no separa el negocio de la persona:", tex: renglones("responsabilidad ilimitada") },
    ],
  },
  {
    id: "e2-reserva",
    lesson: "empresario-individual-sl",
    q: "Una SL se constituye con 1000 € de capital y el primer año gana 2000 €. ¿Cuánto debe guardar en la reserva legal, como mínimo?",
    options: ["Nada, porque ya tiene capital suficiente", "2000 €", "200 €", "400 €"],
    answer: 3,
    steps: [
      { say: "Con menos de 3000 € de capital hay que guardar al menos el 20 % del beneficio:", tex: r`0{,}20 \cdot 2000 = 400\ \text{€}` },
      { say: "Capital y reserva siguen por debajo de 3000 €, así que se guarda el 20 % entero:", tex: r`1000 + 400 = 1400 < 3000` },
    ],
  },
  {
    id: "e2-desembolso",
    lesson: "sociedad-anonima",
    q: "Una sociedad anónima fija su capital en 80 000 €. ¿Cuánto tiene que estar pagado, como mínimo, al constituirla?",
    options: ["80 000 €", "20 000 €", "15 000 €", "60 000 €"],
    answer: 1,
    steps: [
      { say: "El capital supera el mínimo legal:", tex: r`80\,000 \ge 60\,000` },
      { say: "Al constituirla se paga al menos la cuarta parte de ese capital:", tex: r`0{,}25 \cdot 80\,000 = 20\,000\ \text{€}` },
    ],
  },
  {
    id: "e2-junta",
    lesson: "sociedad-anonima",
    q: "En la junta general de una sociedad anónima, ¿de qué dependen los votos de un socio?",
    options: ["De los años que lleva como socio", "De si trabaja en la empresa", "Del número de acciones que tiene", "De nada: cada socio tiene un voto"],
    answer: 2,
    steps: [
      { say: "Cada acción es una parte igual del capital:", tex: renglones("1 acción = 1 voto") },
      { say: "Quien reúne más acciones pesa más:", tex: r`\text{votos} = \dfrac{n}{N} \cdot 100` },
    ],
  },
  {
    id: "e2-consejo",
    lesson: "sociedad-anonima",
    q: "¿Para qué conviene que en el consejo de administración haya más consejeros externos que internos?",
    options: ["Para vigilar mejor a los directivos", "Para que cada accionista tenga un voto", "Para no tener que convocar la junta", "Para que los directivos fijen su propio sueldo"],
    answer: 0,
    steps: [
      { say: "Los consejeros internos son directivos de la empresa:", tex: renglones("internos: se vigilarían a sí mismos") },
      { say: "Los externos no dependen de la dirección:", tex: renglones("externos: dominicales; independientes") },
    ],
  },
  {
    id: "e2-laboral",
    lesson: "laborales-cooperativas",
    q: "¿Qué debe cumplir el capital de una sociedad laboral?",
    options: ["Que todos los socios tengan la misma parte", "Que la mayoría sea de los trabajadores fijos y nadie pase de un tercio", "Que ningún socio trabaje en la empresa", "Que el Estado tenga al menos un tercio"],
    answer: 1,
    steps: [
      { say: "La idea es que la controlen quienes trabajan en ella:", tex: r`\text{trabajadores fijos} > 50\,\%` },
      { say: "Y que ninguno mande solo:", tex: r`\text{cada socio} \le \dfrac{1}{3}` },
    ],
  },
  {
    id: "e2-cooperativa",
    lesson: "laborales-cooperativas",
    q: "En una cooperativa, un socio aportó 9000 € y otro, 1000 €. ¿Cuántos votos tiene cada uno, por regla general?",
    options: ["Nueve el primero y uno el segundo", "El primero decide solo", "Ninguno: decide el consejo", "Uno cada uno"],
    answer: 3,
    steps: [
      { say: "En una sociedad anónima contaría el capital:", tex: r`9000 : 1000 = 9 : 1` },
      { say: "En la cooperativa cuentan las personas:", tex: renglones("1 socio = 1 voto") },
    ],
  },
];

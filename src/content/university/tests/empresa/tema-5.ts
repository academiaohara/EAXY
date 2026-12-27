import { renglones } from "@/components/lesson/notebook/uni-emp/tema5";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 5. El sistema productivo: productividad, costes, punto muerto, procesos, justo a tiempo y planta. */
export const TEMA_5: TestQuestion[] = [
  {
    id: "e5-automatizacion",
    lesson: "funcion-produccion",
    q: "Una máquina mide cada pieza, corrige sus propios ajustes y se detiene sola si algo falla. ¿Cómo se llama esto?",
    options: ["Automatización", "Mecanización", "Almacenamiento", "Flujo de información"],
    answer: 0,
    steps: [
      { say: "Se mira quién controla la operación:", tex: renglones("persona: mecanización", "máquina: automatización") },
      { say: "Aquí nadie la maneja: mide y corrige sola.", tex: renglones("mide; corrige; se detiene") },
    ],
  },
  {
    id: "e5-flexibilidad",
    lesson: "funcion-produccion",
    q: "Una fábrica de zapatillas puede pasar en un día de un modelo a otro sin que suban sus costes. ¿En qué objetivo de producción destaca?",
    options: ["En calidad interna", "En plazo de entrega", "En flexibilidad", "En servicio posventa"],
    answer: 2,
    steps: [
      { say: "Se busca qué sabe hacer bien:", tex: renglones("cambiar de modelo en un día") },
      { say: "Cambiar de producto o de cantidad sin encarecerse define un objetivo:", tex: renglones("flexibilidad = capacidad de cambiar") },
    ],
  },
  {
    id: "e5-botijos",
    lesson: "productividad",
    q: "El primer mes, una empresa hace 100 botijos de 4 € con 10 horas a 20 €/h y 10 kg de arcilla a 1 €/kg. El segundo, 200 botijos de 4 € con 20 horas a 25 €/h y 20 kg a 1,50 €/kg. Si cada mes se valora con sus propios precios, ¿qué le pasa a la productividad total?",
    options: ["Aumenta, porque se producen el doble de botijos", "Disminuye, porque los factores se han encarecido", "No cambia, porque se usa el doble de cada factor", "No se puede calcular, porque hay dos factores"],
    answer: 1,
    steps: [
      { say: "En el primer mes se divide lo producido entre los factores, en euros:", tex: r`\dfrac{100 \cdot 4}{10 \cdot 20 + 10 \cdot 1} = \dfrac{400}{210} \approx 1{,}90` },
      { say: "En el segundo, con los precios de ese mes:", tex: r`\dfrac{200 \cdot 4}{20 \cdot 25 + 20 \cdot 1{,}5} = \dfrac{800}{530} \approx 1{,}51` },
    ],
  },
  {
    id: "e5-variacion",
    lesson: "productividad",
    q: "La productividad total de una empresa pasa de 1,6 a 2. ¿Cuánto ha aumentado?",
    options: ["Un 40 %", "Un 20 %", "Un 4 %", "Un 25 %"],
    answer: 3,
    steps: [
      { say: "Se divide la nueva entre la antigua:", tex: r`\dfrac{2}{1{,}6} = 1{,}25` },
      { say: "Se resta 1 y se pasa a porcentaje:", tex: r`(1{,}25 - 1) \cdot 100 = 25\,\%` },
    ],
  },
  {
    id: "e5-variable",
    lesson: "costes",
    q: "¿Cuál de estos costes de una fábrica de galletas es variable?",
    options: ["El alquiler de la nave", "La caja en la que va cada paquete", "El seguro contra incendios", "El sueldo fijo de la directora"],
    answer: 1,
    steps: [
      { say: "Se pregunta qué pasa si se fabrica el doble:", tex: renglones("alquiler; seguro; sueldo: igual") },
      { say: "Con el doble de paquetes hace falta el doble de cajas:", tex: renglones("cajas: crecen con la producción") },
    ],
  },
  {
    id: "e5-medio",
    lesson: "costes",
    q: "Una empresa tiene 5000 € de costes fijos y 3 € de coste variable por unidad. Si produce 1000 unidades, ¿cuál es su coste medio?",
    options: ["5 €", "3 €", "8 €", "8000 €"],
    answer: 2,
    steps: [
      { say: "Se calcula el coste total:", tex: r`C_T = C_F + c_v \cdot Q = 5000 + 3 \cdot 1000 = 8000\ \text{€}` },
      { say: "Se reparte entre las unidades:", tex: r`C_{Me} = \dfrac{C_T}{Q} = \dfrac{8000}{1000} = 8\ \text{€}` },
    ],
  },
  {
    id: "e5-coste-variable",
    lesson: "punto-muerto",
    q: "Tres ingenieros quieren montar una empresa con 100 000 € de costes fijos al año. Estiman el punto muerto en 10 000 unidades, con un precio de 40 €. ¿Cuál es el coste variable unitario?",
    options: ["10 €", "30 €", "20 €", "No se puede saber con esos datos"],
    answer: 1,
    steps: [
      { say: "De la fórmula del punto muerto se despeja el margen:", tex: r`p - c_v = \dfrac{C_F}{Q_0} = \dfrac{100\,000}{10\,000} = 10\ \text{€}` },
      { say: "Al precio se le quita ese margen:", tex: r`c_v = 40 - 10 = 30\ \text{€}` },
    ],
  },
  {
    id: "e5-medio-muerto",
    lesson: "punto-muerto",
    q: "Una empresa vende a 40 €. Sus costes fijos son de 100 000 € y su punto muerto, de 10 000 unidades. ¿Cuál es el coste medio en el punto muerto?",
    options: ["10 €", "30 €", "20 €", "40 €"],
    answer: 3,
    steps: [
      { say: "En el punto muerto, los costes totales son iguales a los ingresos:", tex: r`C_T = p \cdot Q_0 = 40 \cdot 10\,000 = 400\,000\ \text{€}` },
      { say: "Se dividen entre las unidades:", tex: r`C_{Me} = \dfrac{400\,000}{10\,000} = 40\ \text{€}` },
    ],
  },
  {
    id: "e5-beneficio",
    lesson: "punto-muerto",
    q: "Un producto se vende a 8 €, tiene un coste variable de 5 € y unos costes fijos de 900 €. ¿Cuánto gana la empresa si vende 500 unidades?",
    options: ["600 €", "1500 €", "4000 €", "2500 €"],
    answer: 0,
    steps: [
      { say: "Se calcula el margen de todas las ventas:", tex: r`(p - c_v)\,Q = (8 - 5) \cdot 500 = 1500\ \text{€}` },
      { say: "Se le restan los costes fijos:", tex: r`B = 1500 - 900 = 600\ \text{€}` },
    ],
  },
  {
    id: "e5-reduce",
    lesson: "punto-muerto",
    q: "¿Qué cambio reduce el punto muerto de una empresa?",
    options: ["Bajar el precio de venta", "Pagar un alquiler más alto", "Gastar menos material en cada unidad", "Vender más unidades al mismo precio"],
    answer: 2,
    steps: [
      { say: "Se mira la fórmula:", tex: r`Q_0 = \dfrac{C_F}{p - c_v}` },
      { say: "Si baja el coste variable, crece el margen, que está abajo:", tex: renglones("menos material: más margen") },
    ],
  },
  {
    id: "e5-apalancamiento",
    lesson: "apalancamiento-operativo",
    q: "El apalancamiento operativo de una empresa es 3. Si sus ventas caen un 20 %, ¿qué le pasa a su beneficio?",
    options: ["Cae un 60 %", "Cae un 20 %", "Cae cerca de un 7 %", "Sube un 60 %"],
    answer: 0,
    steps: [
      { say: "El apalancamiento relaciona las dos variaciones:", tex: r`\%\,\Delta B = A_o \cdot \%\,\Delta Q` },
      { say: "Se sustituye, con signo negativo porque es una caída:", tex: r`3 \cdot (-20) = -60\,\%` },
    ],
  },
  {
    id: "e5-riesgo",
    lesson: "apalancamiento-operativo",
    q: "Dos empresas venden lo mismo y ganan lo mismo, pero la primera tiene muchos más costes fijos. ¿Qué se puede afirmar?",
    options: ["La primera tiene menos riesgo", "Las dos tienen el mismo riesgo", "La segunda perdería más si bajaran las ventas", "La primera tiene mayor apalancamiento operativo"],
    answer: 3,
    steps: [
      { say: "El margen total es el beneficio más los costes fijos:", tex: r`(p - c_v)\,Q = B + C_F` },
      { say: "Con el mismo beneficio, más fijos hacen mayor el cociente:", tex: r`A_o = \dfrac{B + C_F}{B} = 1 + \dfrac{C_F}{B}` },
    ],
  },
  {
    id: "e5-procesos",
    lesson: "apalancamiento-operativo",
    q: "El proceso A tiene 2000 € de costes fijos y 6 € de coste variable; el B, 8000 € y 2 €. El precio de venta es el mismo. ¿Cuál conviene para producir 1000 unidades?",
    options: ["El B, porque cada unidad cuesta menos", "El A, porque su coste total es menor", "Da igual, porque cuestan lo mismo", "Ninguno, porque los dos tienen pérdidas"],
    answer: 1,
    steps: [
      { say: "Se calcula el coste total de cada uno:", tex: r`C_{TA} = 2000 + 6 \cdot 1000 = 8000\ \text{€}` },
      { say: "Y se comparan:", tex: r`C_{TB} = 8000 + 2 \cdot 1000 = 10\,000\ \text{€}` },
    ],
  },
  {
    id: "e5-proyecto",
    lesson: "sistemas-productivos",
    q: "Una empresa construye un puente diseñado para un río concreto. ¿Qué sistema productivo usa?",
    options: ["Producción por proyecto", "Producción por lotes", "Producción continua", "Producción en masa"],
    answer: 0,
    steps: [
      { say: "Se cuenta cuántas unidades iguales se hacen:", tex: renglones("una sola: única y a medida") },
      { say: "Es grande, tarda mucho y no se mueve del sitio:", tex: renglones("personas y máquinas van a la obra") },
    ],
  },
  {
    id: "e5-masa",
    lesson: "sistemas-productivos",
    q: "¿Qué rasgo es propio de la producción en masa clásica?",
    options: ["Máquinas de uso general y mucha variedad", "Un coste unitario alto y pocos costes fijos", "Trabajadores que diseñan cada unidad", "Máquinas especializadas y productos iguales"],
    answer: 3,
    steps: [
      { say: "Se busca mucho volumen de un mismo producto:", tex: renglones("mucho volumen; poca variedad") },
      { say: "Eso permite máquinas para una sola tarea, colocadas en cadena:", tex: renglones("muchos fijos; poco coste por unidad") },
    ],
  },
  {
    id: "e5-jit",
    lesson: "justo-a-tiempo",
    q: "¿Qué caracteriza al sistema de producción justo a tiempo (JIT)?",
    options: ["Contratar trabajadores especialistas en una tarea", "Usar maquinaria difícil de adaptar a otras actividades", "Reducir al mínimo los inventarios", "Tener almacenes para atender la demanda de momentos puntuales"],
    answer: 2,
    steps: [
      { say: "La orden de producir la da el pedido del cliente:", tex: renglones("lo que se pide, cuando se pide") },
      { say: "Si no se produce por adelantado, no hay nada que almacenar:", tex: renglones("existencias mínimas") },
    ],
  },
  {
    id: "e5-kanban",
    lesson: "justo-a-tiempo",
    q: "En una línea justo a tiempo, ¿cuándo produce un puesto?",
    options: ["Cuando tiene material y tiempo libre", "Cuando el puesto siguiente le pide piezas", "Cuando lo marca el plan de todo el mes", "Cuando se llena el almacén de producto terminado"],
    answer: 1,
    steps: [
      { say: "El cliente se lleva una unidad y deja un hueco al final:", tex: renglones("hueco: orden de reponer") },
      { say: "Ese hueco pasa de puesto en puesto hacia el principio:", tex: renglones("el siguiente pide; el anterior produce") },
    ],
  },
  {
    id: "e5-cuello",
    lesson: "capacidad-localizacion-planta",
    q: "En una línea, cortar puede hacer 50 piezas por hora; soldar, 30, y pintar, 45. ¿Cuál es la capacidad de la línea?",
    options: ["125 piezas por hora", "45 piezas por hora", "50 piezas por hora", "30 piezas por hora"],
    answer: 3,
    steps: [
      { say: "Cada pieza pasa por los tres puestos, así que se busca el más lento:", tex: renglones("cortar: 50; soldar: 30; pintar: 45") },
      { say: "Ese es el cuello de botella, y marca el ritmo:", tex: renglones("cuello: soldar") },
    ],
  },
  {
    id: "e5-funcional",
    lesson: "capacidad-localizacion-planta",
    q: "Un taller junta los tornos en una zona, las fresadoras en otra y la pintura en otra, y cada pieza hace su propio recorrido. ¿Qué distribución en planta es?",
    options: ["Funcional", "Por producto", "De posición fija", "Celular en U"],
    answer: 0,
    steps: [
      { say: "Se mira cómo están agrupadas las máquinas:", tex: renglones("por tipo: tornos con tornos") },
      { say: "Y si todas las piezas siguen el mismo camino:", tex: renglones("cada pieza, un recorrido distinto") },
    ],
  },
  {
    id: "e5-celula-u",
    lesson: "capacidad-localizacion-planta",
    q: "¿Qué ventaja tiene colocar las máquinas en una célula en U?",
    options: ["El producto no se mueve durante el proceso", "Un operario puede atender varias máquinas", "Hacen falta más operarios especialistas", "Se pueden acumular más piezas entre puestos"],
    answer: 1,
    steps: [
      { say: "La entrada y la salida quedan una al lado de la otra:", tex: renglones("entra por un brazo; sale por el otro") },
      { say: "Desde el centro se llega a todas las máquinas en pocos pasos:", tex: renglones("menos paseos; más tareas") },
    ],
  },
];

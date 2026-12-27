"use client";

import { PuntoMuertoFigure } from "../../uni-emp/E04PuntoMuerto";
import { ProcesosFigure } from "../../uni-emp/E05Apalancamiento";
import { renglones } from "../../uni-emp/tema5";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";

/**
 * University; Empresa; Tema 5 El sistema productivo: ejercicios agrupados por tipo. Los que llevan `source` son de la
 * hoja de problemas o del examen, sin decir de dónde. Dudas en `src/lib/tutor/dudas/uni-emp5.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

const HOJA = "Hoja de problemas";
const EXAMEN = "Examen final";
const PRODUCTIVIDAD = "Productividad";
const COSTES = "Costes";
const MUERTO = "Punto muerto y apalancamiento";
const PROCESOS = "Elegir el proceso";
const SISTEMAS = "Sistemas, justo a tiempo y planta";

export const EXERCISES: ExerciseSpec[] = [
  // ── Productividad ───────────────────────────────────────────────────────
  {
    title: "Productividad por hora de dos turnos",
    level: "basico",
    lesson: 2,
    kind: PRODUCTIVIDAD,
    statement: "En una panadería, el turno de mañana tiene 3 operarios que trabajan 8 horas y hacen 480 barras. El de tarde tiene 4 operarios, 7 horas y 504 barras. ¿Qué turno produce más? ¿Cuál es más productivo?",
    steps: [
      s(r`P_{MO} = \dfrac{\text{producción}}{\text{horas de trabajo}}`, "Hay un solo factor, así que podemos medir en unidades: barras por hora trabajada."),
      s(r`\dfrac{480}{3 \cdot 8} = \dfrac{480}{24} = 20\ \text{barras/h}`, "Calculamos la de la mañana: son 24 horas de trabajo en total."),
      s(r`\dfrac{504}{4 \cdot 7} = \dfrac{504}{28} = 18\ \text{barras/h}`, "Hacemos lo mismo con la tarde: 28 horas."),
    ],
    answer: "La tarde produce más; la mañana es más productiva: 20 barras por hora frente a 18",
  },
  {
    title: "Productividad total, parciales e índices",
    level: "medio",
    lesson: 2,
    kind: PRODUCTIVIDAD,
    source: HOJA,
    statement: (
      <div>
        <p>Una empresa presenta estos datos, en euros. Calcula la productividad total, las parciales y los índices de crecimiento de todas ellas.</p>
        <StatementTable
          head={["Año 1", "Año 2"]}
          rows={[
            { label: "Producción y ventas", cells: ["900 000", "1 100 000"] },
            { label: "Capital", cells: ["40 000", "48 000"] },
            { label: "Mano de obra", cells: ["120 000", "140 000"] },
            { label: "Materias primas", cells: ["150 000", "175 000"] },
            { label: "Energía", cells: ["90 000", "90 000"] },
          ]}
        />
      </div>
    ),
    steps: [
      s(r`P_T = \dfrac{\text{producción}}{\text{suma de factores}} = \dfrac{900}{40 + 120 + 150 + 90} = \dfrac{900}{400} = 2{,}25`, "Año 1: dividimos entre todos los factores. Trabajamos en miles de euros."),
      s(r`P_T = \dfrac{1100}{48 + 140 + 175 + 90} = \dfrac{1100}{453} \approx 2{,}43`, "Año 2: repetimos la cuenta con sus datos."),
      s(r`\text{índice} = \dfrac{P_1}{P_0} = \dfrac{2{,}428}{2{,}25} \approx 1{,}08`, "Comparamos los dos años: la productividad total ha subido casi un 8 %."),
      s(r`\begin{array}{l}\text{capital: } 22{,}5 \text{ y } 22{,}92 \Rightarrow 1{,}02 \\ \text{mano de obra: } 7{,}5 \text{ y } 7{,}86 \Rightarrow 1{,}05 \\ \text{materias primas: } 6 \text{ y } 6{,}29 \Rightarrow 1{,}05 \\ \text{energía: } 10 \text{ y } 12{,}22 \Rightarrow 1{,}22\end{array}`, "Para cada parcial dividimos la producción entre un solo factor, cada año, y después sacamos su índice."),
    ],
    answer: "Total: de 2,25 a 2,43, un 8 % más; la que más crece es la energía, un 22 %",
  },
  {
    title: "Una productividad menor que 1",
    level: "medio",
    lesson: 2,
    kind: PRODUCTIVIDAD,
    source: HOJA,
    statement: (
      <div>
        <p>Una empresa vende mercancías por 300 000 € el primer año y por 450 000 € el segundo. Sus gastos, en euros, son los de la tabla. Analiza la productividad total, las parciales y sus índices.</p>
        <StatementTable
          head={["Año 1", "Año 2"]}
          rows={[
            { label: "Capital", cells: ["300 000", "300 000"] },
            { label: "Mano de obra", cells: ["100 000", "150 000"] },
            { label: "Materias primas", cells: ["200 000", "225 000"] },
            { label: "Energía", cells: ["50 000", "45 000"] },
          ]}
        />
      </div>
    ),
    steps: [
      s(r`P_T = \dfrac{300}{300 + 100 + 200 + 50} = \dfrac{300}{650} \approx 0{,}46`, "Año 1: dividimos la producción entre la suma de los factores, en miles de euros."),
      s(r`P_T = \dfrac{450}{300 + 150 + 225 + 45} = \dfrac{450}{720} = 0{,}625`, "Año 2: hacemos la misma cuenta."),
      s(r`\text{índice} = \dfrac{0{,}625}{0{,}4615} \approx 1{,}35`, "Ha mejorado un 35 %, pero sigue por debajo de 1: lo producido vale menos que lo gastado."),
      s(r`\begin{array}{l}\text{capital: } 1 \text{ y } 1{,}5 \Rightarrow 1{,}5 \\ \text{mano de obra: } 3 \text{ y } 3 \Rightarrow 1 \\ \text{materias primas: } 1{,}5 \text{ y } 2 \Rightarrow 1{,}33 \\ \text{energía: } 6 \text{ y } 10 \Rightarrow 1{,}67\end{array}`, "En las parciales vemos de dónde viene la mejora: de todos los factores menos de la mano de obra."),
    ],
    answer: "Total: de 0,46 a 0,625, un 35 % más; la de la mano de obra no cambia",
  },
  {
    title: "Una fábrica de botijos en dos meses",
    level: "reto",
    lesson: 2,
    kind: PRODUCTIVIDAD,
    source: EXAMEN,
    statement: (
      <div>
        <p>Una empresa fabrica botijos. ¿Cómo cambia su productividad total a) con los precios de cada mes y b) con los precios del primer mes?</p>
        <StatementTable
          head={["Mes 1", "Mes 2"]}
          rows={[
            { label: "Botijos", cells: ["100 a 4 €", "200 a 4 €"] },
            { label: "Mano de obra", cells: ["10 h a 20 €/h", "20 h a 25 €/h"] },
            { label: "Arcilla", cells: ["10 kg a 1 €/kg", "20 kg a 1,50 €/kg"] },
          ]}
        />
      </div>
    ),
    steps: [
      s(r`P_1 = \dfrac{p \cdot Q}{\text{factores}} = \dfrac{100 \cdot 4}{10 \cdot 20 + 10 \cdot 1} = \dfrac{400}{210} \approx 1{,}90`, "Pasamos a euros los datos del primer mes y dividimos.", "a) Precios de cada mes"),
      s(r`P_2 = \dfrac{200 \cdot 4}{20 \cdot 25 + 20 \cdot 1{,}5} = \dfrac{800}{530} \approx 1{,}51`, "Con los precios del segundo mes, la productividad baja."),
      s(r`\dfrac{P_2}{P_1} - 1 = \dfrac{1{,}509}{1{,}905} - 1 \approx -0{,}21`, "Medimos la caída: un 21 %. Se debe a que los factores son más caros."),
      s(r`P_2 = \dfrac{200 \cdot 4}{20 \cdot 20 + 20 \cdot 1} = \dfrac{800}{420} \approx 1{,}90`, "Con los precios del primer mes solo comparamos cantidades: el doble de todo. No cambia.", "b) Precios constantes"),
    ],
    answer: "a) Baja un 21 %; b) no cambia",
  },
  // ── Costes ──────────────────────────────────────────────────────────────
  {
    title: "Fijos, variables, directos e indirectos",
    level: "medio",
    lesson: 3,
    kind: COSTES,
    source: HOJA,
    statement: (
      <div>
        <p>Una empresa fabrica en masa un solo tipo de producto. Di si cada coste del año es fijo o variable, y directo o indirecto.</p>
        <StatementTable
          head={["Fábrica", "Oficinas"]}
          rows={[
            { label: "Salarios fijos y Seguridad Social", cells: ["2 M€", "1 M€"] },
            { label: "Compras de materia prima", cells: ["2 M€", ""] },
            { label: "Consumo de energía", cells: ["2 M€", "1 M€"] },
            { label: "Alquiler de la línea eléctrica", cells: ["0,5 M€", "0,5 M€"] },
            { label: "Amortización por tiempo", cells: ["2 M€", "1 M€"] },
            { label: "Alquiler de un local social", cells: ["", "1 M€"] },
          ]}
        />
      </div>
    ),
    steps: [
      s(renglones("variables: materia prima y", "energía de la fábrica"), "Buscamos los que crecen si se fabrica más: solo son dos."),
      s(renglones("fijos: salarios, alquileres,", "amortizaciones y luz de oficinas"), "Los demás se pagan igual aunque cambie la producción. La luz de las oficinas tampoco depende de ella."),
      s(renglones("directos: los de la fábrica"), "Hay un solo producto, así que todo lo que gasta la fábrica se le puede asignar."),
      s(renglones("indirectos: oficinas y local social"), "Sirven a toda la empresa y no se fabrican productos en ellos."),
      s(r`\begin{array}{l}C_V = 2 + 2 = 4\ \text{M€} \\ C_F = 13 - 4 = 9\ \text{M€} \\ \text{directos} = 8{,}5\ \text{M€} \\ \text{indirectos} = 4{,}5\ \text{M€}\end{array}`, "Sumamos cada grupo y comprobamos que las dos clasificaciones dan 13 millones."),
    ],
    answer: "Variables: materia prima y energía de fábrica; directos: los cinco de la fábrica; el resto, fijos e indirectos",
  },
  {
    title: "Camas de madera: total, medio y marginal",
    level: "basico",
    lesson: 3,
    kind: COSTES,
    source: HOJA,
    statement: "Una empresa paga 300 € de alquiler al mes y fabrica camas de madera. Si hace una cama, la materia prima le cuesta 200 €. Si hace dos, 150 € cada una. Si hace tres, 140 € cada una. ¿Cuáles son, en cada caso, el coste total, el medio y el marginal?",
    steps: [
      s(r`\begin{array}{l}C_T(1) = 300 + 1 \cdot 200 = 500\ \text{€} \\ C_T(2) = 300 + 2 \cdot 150 = 600\ \text{€} \\ C_T(3) = 300 + 3 \cdot 140 = 720\ \text{€}\end{array}`, "Sumamos el alquiler y la materia prima de todas las camas."),
      s(r`C_{Me} = \dfrac{C_T}{Q}:\quad \dfrac{500}{1} = 500;\quad \dfrac{600}{2} = 300;\quad \dfrac{720}{3} = 240\ \text{€}`, "Dividimos cada total entre las camas."),
      s(r`C_{Mg} = \Delta C_T:\quad 500 - 300 = 200;\quad 600 - 500 = 100;\quad 720 - 600 = 120\ \text{€}`, "Restamos cada total y el anterior. Con cero camas el total ya es 300 €."),
    ],
    answer: "Total: 500, 600 y 720 €; medio: 500, 300 y 240 €; marginal: 200, 100 y 120 €",
  },
  {
    title: "Imprimir pocos o muchos libros",
    level: "medio",
    lesson: 3,
    kind: COSTES,
    statement: "Preparar la edición de un libro cuesta 3000 €, y cada ejemplar gasta 2 € de papel y tinta. ¿Cuánto cuesta cada libro si se imprimen 500? ¿Y si se imprimen 2000? ¿A partir de cuántos cuesta menos de 3 €?",
    steps: [
      s(r`C_{Me} = \dfrac{C_F}{Q} + c_v = \dfrac{3000}{500} + 2 = 8\ \text{€}`, "Repartimos el coste fijo entre 500 libros y sumamos el variable."),
      s(r`C_{Me} = \dfrac{3000}{2000} + 2 = 3{,}50\ \text{€}`, "Con 2000 libros, a cada uno le toca menos parte del fijo."),
      s(r`\dfrac{C_F}{Q} + c_v < 3 \Rightarrow \dfrac{3000}{Q} < 1 \Rightarrow Q > 3000`, "Planteamos la condición: la parte fija de cada libro tiene que ser menor que 1 €."),
    ],
    answer: "8 €; 3,50 €; a partir de más de 3000 libros",
  },
  // ── Punto muerto y apalancamiento ───────────────────────────────────────
  {
    title: "Una fábrica de envases metálicos",
    level: "medio",
    lesson: 4,
    kind: MUERTO,
    source: HOJA,
    statement: "Una empresa vende envases metálicos a 10 €. El coste variable unitario es de 4 € y los costes fijos, de 1200 €. a) ¿A partir de qué ventas tiene beneficio? b) ¿Cuánto gana con 300 unidades? c) ¿Cuál es entonces su apalancamiento operativo? d) ¿Cambia si vende 50 unidades más?",
    steps: [
      { tex: r`Q_0 = \dfrac{C_F}{p - c_v} = \dfrac{1200}{10 - 4} = 200\ \text{unidades}`, say: "Dividimos el coste fijo entre el margen de cada envase.", part: "a) Punto muerto" },
      { tex: r`B = (p - c_v)\,Q - C_F = 6 \cdot 300 - 1200 = 600\ \text{€}`, say: "Con 300 envases estamos a la derecha del punto muerto: hay beneficio.", part: "b) Beneficio", fig: { from: 0 } },
      s(r`A_o = \dfrac{(p - c_v)\,Q}{B} = \dfrac{1800}{600} = 3`, "Dividimos el margen total entre el beneficio.", "c) Apalancamiento"),
      s(r`A_o = \dfrac{6 \cdot 350}{6 \cdot 350 - 1200} = \dfrac{2100}{900} \approx 2{,}33`, "Con 350 baja: al alejarnos del punto muerto, el riesgo es menor.", "d) Con 350 unidades"),
    ],
    answer: "a) Más de 200; b) 600 €; c) 3; d) sí, baja a 2,33",
  },
  {
    title: "Vender por debajo del coste variable",
    level: "basico",
    lesson: 4,
    kind: MUERTO,
    source: HOJA,
    statement: "Un producto tiene unos costes fijos anuales de 100 € y un coste variable unitario de 1 €. Se vende a 0,90 €. ¿Cuánto vale su punto muerto?",
    steps: [
      s(r`p - c_v = 0{,}90 - 1 = -0{,}10\ \text{€}`, "Calculamos el margen: en cada unidad se pierden 10 céntimos."),
      s(r`Q_0 = \dfrac{C_F}{p - c_v} = \dfrac{100}{-0{,}10} = -1000`, "La fórmula da una cantidad negativa, que no tiene sentido."),
      s(r`B = -0{,}10 \cdot Q - 100 < 0`, "El beneficio es negativo con cualquier cantidad, y empeora al vender más."),
    ],
    answer: "No hay punto muerto: siempre pierde, y más cuanto más vende",
  },
  {
    title: "Precio igual al coste variable",
    level: "basico",
    lesson: 4,
    kind: MUERTO,
    source: HOJA,
    statement: "Los costes fijos anuales de una empresa son de 2000 €. El coste variable unitario es igual al precio de venta: 2 €. ¿Cuánto vale su punto muerto?",
    steps: [
      s(r`p - c_v = 2 - 2 = 0`, "Calculamos el margen: cada venta solo paga su propio coste."),
      s(r`B = 0 \cdot Q - 2000 = -2000\ \text{€}`, "Venda lo que venda, pierde los costes fijos enteros."),
      s(r`C_T = 2000 + 2Q;\quad I = 2Q`, "En el dibujo, las dos rectas son paralelas: no se cortan nunca."),
    ],
    answer: "No existe: pierde 2000 € con cualquier cantidad",
  },
  {
    title: "Tres ingenieros montan una empresa",
    level: "medio",
    lesson: 4,
    kind: MUERTO,
    source: EXAMEN,
    statement: "Tres ingenieros quieren montar una empresa con 100 000 € de costes fijos al año. Calculan que su punto muerto es de 10 000 unidades con un precio de 40 €. a) ¿Cuál es el coste variable unitario? b) ¿Y el coste medio en el punto muerto?",
    steps: [
      s(r`Q_0 = \dfrac{C_F}{p - c_v} \Rightarrow p - c_v = \dfrac{C_F}{Q_0} = \dfrac{100\,000}{10\,000} = 10\ \text{€}`, "Despejamos el margen de la fórmula del punto muerto.", "a) Coste variable"),
      s(r`c_v = p - 10 = 40 - 10 = 30\ \text{€}`, "Al precio le restamos el margen."),
      s(r`C_{Me} = \dfrac{C_F}{Q_0} + c_v = \dfrac{100\,000}{10\,000} + 30 = 40\ \text{€}`, "Repartimos el fijo y sumamos el variable: sale el precio, como tiene que ser.", "b) Coste medio"),
    ],
    answer: "a) 30 €; b) 40 €, igual que el precio",
  },
  {
    title: "Del punto muerto al apalancamiento",
    level: "reto",
    lesson: 5,
    kind: MUERTO,
    source: HOJA,
    statement: "El punto muerto de una empresa es el 20 % de sus ventas. ¿Cuánto vale su apalancamiento operativo?",
    steps: [
      s(r`Q_0 = \dfrac{C_F}{p - c_v} \Rightarrow C_F = (p - c_v)\,Q_0`, "No tenemos costes ni precio, así que escribimos el coste fijo con el punto muerto."),
      s(r`A_o = \dfrac{(p - c_v)\,Q}{(p - c_v)\,Q - (p - c_v)\,Q_0} = \dfrac{Q}{Q - Q_0}`, "Lo ponemos en la fórmula y simplificamos el margen."),
      s(r`A_o = \dfrac{Q}{Q - 0{,}2Q} = \dfrac{1}{0{,}8} = 1{,}25`, "Usamos el dato: el punto muerto es 0,2 veces las ventas."),
    ],
    answer: "1,25",
  },
  {
    title: "Pérdidas con 500 unidades",
    level: "medio",
    lesson: 4,
    kind: MUERTO,
    source: HOJA,
    statement: "Una empresa tiene un margen unitario de 5 €. Al fabricar 500 unidades pierde 500 €. a) ¿Cuál es su punto muerto? b) La planta puede hacer 900 unidades como máximo: ¿cuál es el mayor beneficio posible? c) ¿Cuánto vale el apalancamiento operativo con 900?",
    steps: [
      s(r`B = m \cdot Q - C_F \Rightarrow C_F = 5 \cdot 500 - (-500) = 3000\ \text{€}`, "Con las pérdidas sacamos el coste fijo.", "a) Punto muerto"),
      s(r`Q_0 = \dfrac{C_F}{m} = \dfrac{3000}{5} = 600\ \text{unidades}`, "Dividimos entre el margen."),
      { tex: r`B = 5 \cdot 900 - 3000 = 1500\ \text{€}`, say: "El beneficio crece con la cantidad, así que el máximo está en la capacidad de la planta.", part: "b) Beneficio máximo", fig: { from: 0 } },
      s(r`A_o = \dfrac{m \cdot Q}{B} = \dfrac{4500}{1500} = 3`, "Si las ventas bajan un 10 %, el beneficio baja un 30 %.", "c) Apalancamiento"),
    ],
    answer: "a) 600 unidades; b) 1500 €; c) 3",
  },
  {
    title: "Un componente industrial y una caída de ventas",
    level: "medio",
    lesson: 5,
    kind: MUERTO,
    source: HOJA,
    statement: "Una empresa fabrica un componente con 2 000 000 € de costes fijos al año. Cada uno tiene un coste variable de 1000 € y se vende a 2000 €. a) ¿Cuál es su punto muerto? b) Si vende 4000, ¿cuál es su apalancamiento operativo? c) ¿Qué pasa si las ventas bajan un 50 %?",
    steps: [
      s(r`Q_0 = \dfrac{C_F}{p - c_v} = \dfrac{2\,000\,000}{2000 - 1000} = 2000\ \text{unidades}`, "Dividimos el coste fijo entre el margen.", "a) Punto muerto"),
      s(r`A_o = \dfrac{1000 \cdot 4000}{1000 \cdot 4000 - 2\,000\,000} = \dfrac{4}{2} = 2`, "Dividimos el margen total entre el beneficio, en millones.", "b) Apalancamiento"),
      s(r`\%\,\Delta B = A_o \cdot \%\,\Delta Q = 2 \cdot (-50) = -100\,\%`, "El beneficio varía el doble que las ventas: desaparece entero.", "c) Caída del 50 %"),
      s(r`Q = 2000 = Q_0 \Rightarrow B = 0`, "Lo comprobamos: con la mitad de ventas está justo en el punto muerto."),
    ],
    answer: "a) 2000 unidades; b) 2; c) el beneficio cae un 100 %, a cero",
  },
  // ── Elegir el proceso ───────────────────────────────────────────────────
  {
    title: "Dos procesos para un producto nuevo",
    level: "medio",
    lesson: 5,
    kind: PROCESOS,
    source: HOJA,
    statement: "Un producto se venderá a 30 €. El proceso A tiene 5000 € de costes fijos y 20 € de coste variable; el B, 25 000 € y 10 €. a) ¿Con qué producción dan el mismo beneficio? ¿Cuál conviene por encima y por debajo? b) Calcula el umbral de rentabilidad de cada uno. c) Calcula su apalancamiento operativo con 2000 unidades. ¿Cuál es más flexible?",
    steps: [
      s(r`C_{FA} + c_{vA}\,Q = C_{FB} + c_{vB}\,Q \Rightarrow 5000 + 20Q = 25\,000 + 10Q`, "El precio es el mismo, así que igualamos los costes totales.", "a) Mismo beneficio"),
      { tex: r`Q = \dfrac{25\,000 - 5000}{20 - 10} = 2000\ \text{unidades}`, say: "Por debajo conviene A, con menos fijos; por encima, B, con menos coste variable.", fig: { from: 0 } },
      s(r`Q_{0A} = \dfrac{5000}{30 - 20} = 500;\quad Q_{0B} = \dfrac{25\,000}{30 - 10} = 1250`, "Con cada proceso dividimos su coste fijo entre su margen.", "b) Umbrales"),
      s(r`A_{oA} = \dfrac{20\,000}{15\,000} \approx 1{,}33;\quad A_{oB} = \dfrac{40\,000}{15\,000} \approx 2{,}67`, "Los dos ganan 15 000 €, pero B tiene el doble de apalancamiento: más riesgo. A es más flexible.", "c) Apalancamiento"),
    ],
    answer: "a) 2000; por debajo, A, y por encima, B; b) 500 y 1250; c) 1,33 y 2,67: A es más flexible",
  },
  {
    title: "La gerente y sus dos procesos",
    level: "reto",
    lesson: 5,
    kind: PROCESOS,
    source: HOJA,
    statement: "Un producto se vende a 20 €. El proceso A tiene 40 000 € de costes fijos y 13 € de coste variable; el B, 20 000 € y 15 €. Se prevé vender 10 000 unidades. a) ¿Qué proceso conviene? b) Con el apalancamiento operativo, calcula el beneficio si se venden 11 000. c) ¿Y si con B el producto fuera mejor y se vendiera a 25 €? d) ¿Y si a ese precio las ventas de B bajaran a 6000?",
    steps: [
      s(r`Q_{0A} = \dfrac{40\,000}{7} \approx 5714;\quad Q_{0B} = \dfrac{20\,000}{5} = 4000`, "Calculamos los puntos muertos: B empieza a ganar antes.", "a) Elegir proceso"),
      s(r`40\,000 + 13Q = 20\,000 + 15Q \Rightarrow Q = 10\,000`, "Con la venta prevista cuestan lo mismo. Los dos ganan 30 000 €."),
      s(r`A_{oA} = \dfrac{7 \cdot 10\,000}{30\,000} \approx 2{,}33;\quad A_{oB} = \dfrac{5 \cdot 10\,000}{30\,000} \approx 1{,}67`, "Empatados en beneficio, B tiene menos riesgo: es el prudente. A conviene si se espera vender más.", "b) Con 11 000 unidades"),
      s(r`\begin{array}{l}B_A = 30\,000\,(1 + 2{,}333 \cdot 0{,}1) = 37\,000\ \text{€} \\ B_B = 30\,000\,(1 + 1{,}667 \cdot 0{,}1) = 35\,000\ \text{€}\end{array}`, "Las ventas suben un 10 % y el beneficio, ese porcentaje por el apalancamiento."),
      s(r`B_B = (25 - 15) \cdot 10\,000 - 20\,000 = 80\,000\ \text{€}`, "Con el precio nuevo ya no sirve comparar solo costes. B gana mucho más que los 30 000 € de A.", "c) B a 25 €"),
      s(r`B_B = (25 - 15) \cdot 6000 - 20\,000 = 40\,000\ \text{€}`, "Aunque venda menos, sigue por encima de los 30 000 € de A.", "d) B vende 6000"),
    ],
    answer: "a) Empatan a 30 000 €; B tiene menos riesgo; b) A: 37 000 €; B: 35 000 €; c) B: 80 000 €; d) B: 40 000 €",
  },
  {
    title: "Fabricar el mando o comprarlo",
    level: "basico",
    lesson: 5,
    kind: PROCESOS,
    source: HOJA,
    statement: "Una juguetera va a producir 8000 coches teledirigidos. El mando puede comprarse a 9 € la unidad o fabricarse con 3 € de coste variable y 4200 € de costes fijos. a) ¿Qué es más barato? b) ¿Con qué cantidad daría igual?",
    steps: [
      s(r`C_{\text{comprar}} = 9 \cdot 8000 = 72\,000\ \text{€}`, "Al comprar no hay costes fijos: solo multiplicamos.", "a) Para 8000 mandos"),
      s(r`C_{\text{fabricar}} = C_F + c_v\,Q = 4200 + 3 \cdot 8000 = 28\,200\ \text{€}`, "Al fabricar sumamos los fijos. Sale mucho más barato."),
      s(r`9Q = 4200 + 3Q \Rightarrow Q = \dfrac{4200}{6} = 700\ \text{mandos}`, "Igualamos los dos costes. Con menos de 700 conviene comprar; con más, fabricar.", "b) Indiferencia"),
    ],
    answer: "a) Fabricarlo: 28 200 € frente a 72 000 €; b) 700 mandos",
  },
  {
    title: "Dos astilleros de embarcaciones deportivas",
    level: "medio",
    lesson: 5,
    kind: PROCESOS,
    source: HOJA,
    statement: "Dos empresas venden embarcaciones a 700 000 €. La A tiene 50 millones de euros de costes fijos y 200 000 € de coste variable; la B, 30 millones y 300 000 €. a) Halla sus puntos muertos. b) ¿Con qué producción tienen el mismo coste? c) Con 200 embarcaciones, ¿qué pasa con el beneficio de cada una si vende un 60 % más?",
    steps: [
      s(r`Q_{0A} = \dfrac{50}{0{,}7 - 0{,}2} = 100;\quad Q_{0B} = \dfrac{30}{0{,}7 - 0{,}3} = 75`, "Trabajamos en millones de euros y dividimos fijos entre margen.", "a) Puntos muertos"),
      s(r`50 + 0{,}2Q = 30 + 0{,}3Q \Rightarrow Q = \dfrac{20}{0{,}1} = 200`, "Por debajo de 200 tiene menos costes B; por encima, A.", "b) Mismo coste"),
      s(r`A_{oA} = \dfrac{0{,}5 \cdot 200}{50} = 2;\quad A_{oB} = \dfrac{0{,}4 \cdot 200}{50} = 1{,}6`, "Las dos ganan 50 millones, y dividimos entre esa cantidad.", "c) Un 60 % más"),
      s(r`\%\,\Delta B_A = 2 \cdot 60 = 120\,\%;\quad \%\,\Delta B_B = 1{,}6 \cdot 60 = 96\,\%`, "A gana más con la subida. Con una bajada también perdería más: tiene más riesgo."),
    ],
    answer: "a) 100 y 75; b) 200; c) A gana un 120 % más y B, un 96 % más",
  },
  // ── Sistemas, justo a tiempo y planta ───────────────────────────────────
  {
    title: "¿Qué objetivo está fallando?",
    level: "basico",
    lesson: 1,
    kind: SISTEMAS,
    statement: "Di qué objetivo de producción falla en cada caso: a) una tienda de muebles entrega la mitad de los pedidos una semana tarde; b) una fábrica de móviles tarda un año en poder lanzar un modelo nuevo; c) el 8 % de las bombillas sale sin funcionar; d) un taller gasta el doble que su competencia en hacer la misma pieza.",
    steps: [
      s(renglones("fecha incumplida: plazo"), "a) Fijémonos en la fecha: el mueble puede ser bueno y barato, pero no llega cuando se prometió."),
      s(renglones("cambiar de producto: flexibilidad"), "b) El problema es que no puede cambiar con rapidez."),
      s(renglones("no cumple el diseño: calidad"), "c) Es la calidad interna: la pieza no cumple sus especificaciones."),
      s(renglones("lo mismo gastando más: coste"), "d) Consigue el mismo resultado con más recursos: es menos eficiente."),
    ],
    answer: "a) Plazo; b) flexibilidad; c) calidad; d) coste",
  },
  {
    title: "¿Qué sistema productivo es?",
    level: "basico",
    lesson: 6,
    kind: SISTEMAS,
    statement: "Identifica el sistema productivo: a) una central que genera electricidad día y noche; b) la construcción de un estadio; c) una guitarrera que hace cada guitarra al gusto del músico; d) una planta con una cadena que monta 900 lavadoras iguales al día; e) una imprenta que hace 2000 folletos de un cliente y después 5000 carteles de otro.",
    steps: [
      s(renglones("flujo que no para: continua"), "a) No contamos unidades, sino un flujo que no se detiene."),
      s(renglones("una obra única: por proyecto"), "b) Es una sola unidad, enorme, que no se mueve del sitio."),
      s(renglones("pocas y a medida: artesanal"), "c) Cada unidad es distinta y depende del oficio de quien la hace."),
      s(renglones("muchas e iguales: en masa"), "d) Hay una cadena y un producto que no cambia."),
      s(renglones("una tanda y después otra: por lotes"), "e) Dentro de cada tanda todo es igual, pero entre tandas se cambia de producto."),
    ],
    answer: "a) Continua; b) por proyecto; c) artesanal; d) en masa; e) por lotes",
  },
  {
    title: "¿Es justo a tiempo?",
    level: "medio",
    lesson: 7,
    kind: SISTEMAS,
    source: EXAMEN,
    statement: "Verdadero o falso. El sistema justo a tiempo se caracteriza por: a) reducir al mínimo los inventarios; b) contratar trabajadores especialistas en una sola tarea; c) usar maquinaria difícil de ajustar a otras actividades; d) tener almacenes para atender los picos de demanda.",
    steps: [
      s(renglones("se produce lo que se pide"), "a) Verdadera: si producimos solo lo pedido, no hay nada que guardar."),
      s(renglones("operarios versátiles"), "b) Falsa: necesitamos personas que cambien de tarea según lo que se pida."),
      s(renglones("ajuste rápido: lotes pequeños"), "c) Falsa: si ajustar la máquina cuesta mucho, los lotes tienen que ser grandes."),
      s(renglones("almacén: tapa los problemas"), "d) Falsa: los picos se atienden cambiando el ritmo, no con existencias."),
    ],
    answer: "a) V; b) F; c) F; d) F",
  },
  {
    title: "El cuello de botella de un taller de sillas",
    level: "medio",
    lesson: 8,
    kind: SISTEMAS,
    statement: "Cada silla pasa por tres puestos: cortar, 3 minutos; montar, 5 minutos; pintar, 4 minutos. Hay un puesto de cada tipo. a) ¿Cuál es la capacidad del taller por hora? b) ¿Y si se añade otro puesto de montaje igual?",
    steps: [
      s(r`\text{capacidad} = \dfrac{60}{t}:\quad \dfrac{60}{3} = 20;\quad \dfrac{60}{5} = 12;\quad \dfrac{60}{4} = 15\ \text{sillas/h}`, "Calculamos cuántas sillas hace cada puesto en una hora.", "a) Un puesto de cada"),
      s(renglones("mínimo de 20, 12 y 15: 12 sillas/h"), "Manda el más lento, montar: es el cuello de botella."),
      s(r`2 \cdot 12 = 24\ \text{sillas/h}`, "Con dos puestos de montaje duplicamos su capacidad.", "b) Dos de montaje"),
      s(renglones("mínimo de 20, 24 y 15: 15 sillas/h"), "El cuello de botella pasa a ser pintar: la capacidad sube, pero no se duplica."),
    ],
    answer: "a) 12 sillas por hora; b) 15 sillas por hora",
  },
  {
    title: "¿Cerca del mercado o suelo barato?",
    level: "medio",
    lesson: 8,
    kind: SISTEMAS,
    statement: "Una fábrica puede instalarse en una ciudad, con 60 000 € de costes fijos al año y 2 € de transporte por unidad, o en un pueblo, con 36 000 € y 5 € por unidad. El resto de los costes es igual. ¿Qué sitio conviene para 5000 unidades al año? ¿Y para 12 000?",
    steps: [
      s(r`C_{\text{ciudad}} = 60\,000 + 2Q;\quad C_{\text{pueblo}} = 36\,000 + 5Q`, "Escribimos el coste de cada sitio: lo fijo más el transporte."),
      s(r`60\,000 + 2Q = 36\,000 + 5Q \Rightarrow Q = \dfrac{24\,000}{3} = 8000`, "Igualamos para saber cuándo cuestan lo mismo."),
      s(r`Q = 5000:\quad 70\,000\ \text{€} \text{ y } 61\,000\ \text{€}`, "Por debajo de 8000 gana el pueblo, con menos costes fijos."),
      s(r`Q = 12\,000:\quad 84\,000\ \text{€} \text{ y } 96\,000\ \text{€}`, "Por encima gana la ciudad: el transporte barato compensa el suelo caro."),
    ],
    answer: "Para 5000, el pueblo; para 12 000, la ciudad",
  },
  {
    title: "¿Qué distribución en planta conviene?",
    level: "basico",
    lesson: 8,
    kind: SISTEMAS,
    statement: "Elige la distribución en planta: a) una planta que embotella agua todo el día; b) un astillero que construye un ferri; c) un taller de mecanizado que recibe cada semana piezas distintas; d) una fábrica justo a tiempo con familias de piezas parecidas y lotes pequeños.",
    steps: [
      s(renglones("mismo recorrido siempre: por producto"), "a) Ponemos las máquinas en línea, en el orden del proceso."),
      s(renglones("el producto no se mueve: posición fija"), "b) Son los operarios y las máquinas los que van al barco."),
      s(renglones("cada pieza, su camino: funcional"), "c) Agrupamos las máquinas por tipo: tornos con tornos y fresadoras con fresadoras."),
      s(renglones("flujo y flexibilidad: célula en U"), "d) Montamos una célula para cada familia, con operarios que atienden varias máquinas."),
    ],
    answer: "a) Por producto; b) posición fija; c) funcional; d) celular en U",
  },
];

const u = (v: number) => ({ v, label: String(v) });
function EnvasesFigure({ beat }: { beat: number }) {
  return <PuntoMuertoFigure beat={beat} cf={1200} cv={4} p={10} qMax={400} yMax={4200} xm={[u(200)]} ym={[u(1200), u(2000)]} />;
}
function PerdidasFigure({ beat }: { beat: number }) {
  // El enunciado solo da el margen, 5 €: se dibuja con c_v = 0, es decir, margen total frente a coste fijo.
  return <PuntoMuertoFigure beat={beat} cf={3000} cv={0} p={5} qMax={960} yMax={4900} xm={[u(600), u(900)]} ym={[u(3000), u(4500)]} margen />;
}
function DosProcesosFigure({ beat }: { beat: number }) {
  return <ProcesosFigure beat={beat} a={{ cf: 5000, cv: 20 }} b={{ cf: 25000, cv: 10 }} qc={2000} qMax={4000} yMax={90000} rot="2000" />;
}

const POR_TITULO: Record<string, ExerciseFigure> = {
  "Una fábrica de envases metálicos": EnvasesFigure,
  "Pérdidas con 500 unidades": PerdidasFigure,
  "Dos procesos para un producto nuevo": DosProcesosFigure,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => POR_TITULO[e.title] ?? null);

export default function ProduccionEjercicios() {
  return <ExerciseNotebook id="emp5-ejercicios" title="El sistema productivo" level="Empresa; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}

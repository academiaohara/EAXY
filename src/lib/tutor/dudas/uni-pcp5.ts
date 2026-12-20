import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp5-ejercicios` (Tema 5, Capacidad; `ejercicios/uni-pcp/CapacidadApuntes.tsx`). Una entrada por ejercicio,
 * con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp5");

export const DUDAS_UNI_PCP5: ExerciseDoubts[] = [
  // ── Capacidad estándar ─────────────────────────────────────────────────
  ejercicio(0, "estandar", [
    [1, duda("estandar-44", "¿De dónde salen las 44 h?", [
      paso("Contamos cinco días de 8 h.", r`5 \cdot 8 = 40`),
      paso("Sumamos las 4 h del sábado.", r`40 + 4 = 44`),
    ], "La semana 1 tiene festivos: solo 4 días de 8 h, 32 h.")],
    [2, duda("estandar-tu", "¿Por qué el mantenimiento se resta antes de la eficiencia?", [
      paso("Vemos que durante el mantenimiento la máquina no trabaja.", r`T_u = T - \text{paradas}`),
      paso("Vemos que la eficiencia solo se aplica a las horas que sí trabaja.", r`C = T_u \cdot E`),
    ], "Primero las horas reales de trabajo; luego lo que rinden.")],
    [3, duda("estandar-12", "¿Cómo puede una máquina dar más horas estándar que de reloj?", [
      paso("Leemos su eficiencia: hace en 1 h lo que el estándar prevé en 1,2 h.", r`E = 1{,}2`),
      paso("Multiplicamos sus horas por esa eficiencia.", r`40 \cdot 1{,}2 = 48`),
    ], "Una eficiencia mayor que 1 significa que trabaja más rápido que el estándar.")],
    [4, duda("estandar-m2", "¿Por qué M2 rinde menos solo en la semana 4?", [
      paso("Leemos el enunciado: esa semana la lleva personal en formación.", r`E_4 = 0{,}8`),
      paso("Multiplicamos sus horas por 0,8.", r`44 \cdot 0{,}8 = 35{,}2`),
    ], "La capacidad puede cambiar de una semana a otra.")],
  ]),
  // ── CPOF ───────────────────────────────────────────────────────────────
  ejercicio(1, "cpof", [
    [1, duda("cpof-horas", "¿Por qué un cuarto de hora para A?", [
      paso("Leemos su tiempo estándar: 15 minutos.", r`15 \text{ min}`),
      paso("Lo pasamos a horas.", r`\tfrac{15}{60} = \tfrac{1}{4}`),
    ], "La carga se suma en horas estándar.")],
    [2, duda("cpof-total", "¿Cómo sale la carga de la primera semana?", [
      paso("Multiplicamos las unidades de cada producto por sus horas.", r`\tfrac{1}{4}\,A_1 + \tfrac{1}{2}\,B_1`),
      paso("Sumamos para tener la carga de todo el taller.", r`= 90 \text{ h}^*`),
    ], "Es la carga global, aún sin repartir entre máquinas.")],
    [3, duda("cpof-historico", "¿Por qué repartimos con el histórico?", [
      paso("Vemos que el CPOF no tiene la ruta de cada producto.", r`\text{sin rutas}`),
      paso("Usamos el peso de cada máquina en las horas del año pasado.", r`\tfrac{2460}{7537} = 0{,}326`),
    ], "El CPOF supone que la carga se reparte como en el pasado.")],
    [4, duda("cpof-wc1", "¿Cómo sale 35,9 en la semana 3?", [
      paso("Tomamos la carga total de esa semana.", r`110 \text{ h}^*`),
      paso("La multiplicamos por el peso de WC1.", r`0{,}326 \cdot 110 = 35{,}9`),
    ], "Cada máquina recibe su porcentaje de la carga total.")],
    [5, duda("cpof-suma", "¿Cómo comprobamos que no se pierde carga?", [
      paso("Sumamos los porcentajes de las tres máquinas.", r`0{,}326 + 0{,}537 + 0{,}137 = 1`),
      paso("Sumamos las tres cargas de la semana 1.", r`29{,}4 + 48{,}3 + 12{,}3 = 90`),
    ], "Las cargas de las máquinas suman la carga total.")],
    [6, duda("cpof-wc3", "¿Por qué WC3 tiene tan poca carga?", [
      paso("Miramos su peso en el histórico.", r`0{,}137`),
      paso("Vemos que se lleva menos del 14 % de la carga.", r`0{,}137 \cdot 110 = 15{,}1`),
    ], "En el pasado WC3 trabajó poco, y el CPOF le asigna poco.")],
    [7, duda("cpof-limite", "¿Qué hacemos con las semanas en que WC1 se pasa?", [
      paso("Comparamos con su capacidad de 34 h.", r`35{,}9 > 34;\ 34{,}3 > 34`),
      paso("Vemos que se pasa poco: bastan horas extra o mover algo de carga.", r`35{,}9 - 34 = 1{,}9`),
    ], "Excesos pequeños se arreglan con horas extra o adelantando trabajo.")],
  ]),
  // ── Bill of Labor con una máquina visitada dos veces ──────────────────
  ejercicio(2, "bol", [
    [1, duda("bol-preparacion", "¿Por qué dividimos la preparación entre el lote?", [
      paso("Vemos que la preparación se hace una vez por lote.", r`s = 15 \text{ min por lote}`),
      paso("La repartimos entre las 5 unidades del lote.", r`\tfrac{15}{5} = 3`),
    ], "La preparación por unidad es la del lote entre su tamaño.")],
    [2, duda("bol-montaje", "¿Por qué el montaje de SKU1 lleva lote de 10?", [
      paso("Leemos el lote del montaje: 10 unidades.", r`\tfrac{5}{10} = 0{,}5`),
      paso("Sumamos el tiempo de operación.", r`0{,}5 + 2{,}5 = 3`),
    ], "Cada operación usa el lote de su propio artículo.")],
    [3, duda("bol-dos-visitas", "¿Por qué sumamos dos veces COMP1 en MAQ1?", [
      paso("Miramos la ruta: COMP1 pasa por MAQ1, luego MAQ2 y vuelve a MAQ1.", r`MAQ_1 \to MAQ_2 \to MAQ_1`),
      paso("Sumamos los minutos de las dos visitas.", r`13 + 17 = 30`),
    ], "Una máquina visitada dos veces suma las dos operaciones.")],
    [4, duda("bol-tres", "¿Por qué multiplicamos COMP2 por 3?", [
      paso("Miramos la lista de materiales: cada SKU1 lleva tres COMP2.", r`\text{SKU}_1 \to 3\,\text{COMP}_2`),
      paso("Multiplicamos sus minutos por tres.", r`3 \cdot 15 = 45`),
    ], "El Bill of Labor pondera cada componente por cuántos lleva el producto.")],
    [5, duda("bol-traspuesta", "¿Por qué la traspuesta?", [
      paso("Vemos que el Bill of Labor tiene productos en filas y máquinas en columnas.", r`\text{BoL}`),
      paso("Vemos que al trasponerla, cada fila es una máquina y se multiplica por el MPS.", r`\text{BoL}^{T} \cdot \text{MPS}`),
    ], "Así sale una fila de carga por máquina y una columna por periodo.")],
    [6, duda("bol-ejemplo", "¿De dónde salen el 50 y el 17?", [
      paso("Leemos el MPS del periodo 1 de los otros productos.", r`50;\ 17`),
      paso("Los multiplicamos por sus minutos en MAQ1.", r`5 \cdot 50 + 25 \cdot 17 = 675`),
    ], "La carga suma lo que pide cada producto del MPS.")],
    [7, duda("bol-cero", "¿Por qué MAQ2 tiene 0 en el periodo 2?", [
      paso("Miramos el MPS de ese periodo: solo hay productos que no pasan por MAQ2.", r`\text{BoL}_{MAQ_2} = 0`),
      paso("Multiplicamos: todo da 0.", r`0 \cdot \text{MPS} = 0`),
    ], "Si nada de lo que se fabrica pasa por una máquina, su carga es 0.")],
  ]),
  // ── Listas de capacidad en horas por día ──────────────────────────────
  ejercicio(3, "horasdia", [
    [1, duda("horasdia-lote", "¿Por qué FP1 tiene lote de 100?", [
      paso("Leemos el lote de FP1 en el enunciado.", r`Q = 100`),
      paso("Repartimos la preparación entre él.", r`\tfrac{30}{100} + 0{,}1 = 0{,}4`),
    ], "Cada artículo reparte su preparación entre su lote.")],
    [2, duda("horasdia-c2", "¿Por qué C2 tiene un tiempo de preparación tan bajo por unidad?", [
      paso("Vemos que su lote es muy grande, de 600.", r`\tfrac{30}{600} = 0{,}05`),
      paso("Sumamos su tiempo de operación.", r`0{,}05 + 0{,}2 = 0{,}25`),
    ], "Con lotes grandes la preparación por unidad casi desaparece.")],
    [3, duda("horasdia-fp1", "¿Por qué C1 cuenta en CEL2 y C2 en CEL1?", [
      paso("Miramos en qué célula se hace cada componente.", r`C_1 \to CEL_2;\quad C_2 \to CEL_1`),
      paso("Sumamos cada uno en su célula.", r`0{,}4 + 3 \cdot 0{,}25 = 1{,}15;\quad 0{,}15 + 0{,}55 = 0{,}7`),
    ], "Cada operación carga la célula donde se hace.")],
    [4, duda("horasdia-fp2", "¿Por qué FP2 no carga CEL2?", [
      paso("Vemos que FP2 y su C2 se hacen en CEL1.", r`FP_2 \to CEL_1`),
      paso("Y vemos que no lleva C1.", r`0 \text{ en } CEL_2`),
    ], "Si ninguna operación pasa por una célula, su BoL es 0.")],
    [5, duda("horasdia-minutos", "¿Por qué las cargas salen tan grandes?", [
      paso("Vemos que están en minutos y por trimestre.", r`42\,250 \text{ min}`),
      paso("Vemos que para compararlas con la jornada hay que pasarlas a horas por día.", r`\tfrac{\text{min}}{3 \cdot 30 \cdot 60}`),
    ], "Son minutos de todo un trimestre.")],
    [6, duda("horasdia-cel2", "¿Por qué CEL2 tiene 0 en el segundo trimestre?", [
      paso("Vemos que CEL2 solo trabaja para FP1.", r`CEL_2 = 0{,}7\,FP_1`),
      paso("Y vemos que en ese trimestre no se fabrica FP1.", r`FP_1 = 0`),
    ], "Sin FP1 no hay carga en CEL2.")],
    [7, duda("horasdia-dias", "¿Por qué 3 · 30 · 60?", [
      paso("Contamos tres meses de 30 días en un trimestre.", r`3 \cdot 30 = 90 \text{ días}`),
      paso("Multiplicamos por 60 para pasar los minutos a horas.", r`90 \cdot 60 = 5400`),
    ], "Dividir entre 5400 da horas por día.")],
    [8, duda("horasdia-ocho", "¿Qué hacemos con los trimestres en que CEL1 pasa de 8 h?", [
      paso("Comparamos con la jornada de 8 h.", r`10{,}19 > 8;\ 13{,}75 > 8`),
      paso("Vemos que el cuarto necesita casi un segundo turno parcial.", r`13{,}75 - 8 = 5{,}75`),
    ], "Hacen falta horas extra, turnos o adelantar producción a los trimestres flojos.")],
  ]),
  // ── Tres centros y recomendaciones ─────────────────────────────────────
  ejercicio(4, "recomendaciones", [
    [1, duda("recom-c", "¿Por qué C tiene dos tiempos?", [
      paso("Miramos su ruta: pasa por WC200 y por WC300.", r`C \to WC_{200},\ WC_{300}`),
      paso("Calculamos un tiempo por unidad en cada centro.", r`0{,}825 \mid 0{,}9175`),
    ], "Cada operación de la ruta da su tiempo en su centro.")],
    [2, duda("recom-x", "¿Por qué X lleva 2 · 0,72 en WC200?", [
      paso("Miramos la lista de materiales: X lleva dos A.", r`X \to 2\,A`),
      paso("Vemos que A se hace en WC200.", r`2 \cdot 0{,}72 = 1{,}44`),
    ], "El BoL de X incluye las horas de sus componentes.")],
    [3, duda("recom-y", "¿Por qué Y suma una A y dos C en WC200?", [
      paso("Miramos la lista de materiales de Y.", r`Y \to A + 2\,C`),
      paso("Sumamos lo que hacen en WC200.", r`0{,}72 + 2 \cdot 0{,}825 = 2{,}37`),
    ], "Se suman las horas de todos los componentes que pasan por el centro.")],
    [4, duda("recom-capacidad", "¿Por qué WC200 tiene 80 h?", [
      paso("Contamos una jornada de 5 días de 8 h.", r`5 \cdot 8 = 40`),
      paso("Vemos que WC200 trabaja a dos turnos.", r`2 \cdot 40 = 80`),
    ], "La capacidad depende de los turnos de cada centro.")],
    [5, duda("recom-wc100", "¿Cómo sale la carga de WC100?", [
      paso("Multiplicamos el BoL de cada producto en WC100 por su MPS.", r`0{,}517\,X + 1{,}125\,Y`),
      paso("Repetimos en cada semana.", r`33{,}3;\ 33{,}3;\ 30{,}3;\ 30{,}3;\ 35{,}9`),
    ], "Cada centro suma lo que piden todos los productos del MPS.")],
    [6, duda("recom-wc300", "¿Por qué WC300 se pasa todas las semanas?", [
      paso("Comparamos su carga con sus 40 h.", r`41{,}5 \text{ a } 50{,}7 > 40`),
      paso("Vemos que Y carga mucho WC300 con sus dos C.", r`1{,}835 \text{ h por Y}`),
    ], "Es el cuello de botella del plan.")],
    [7, duda("recom-27", "¿De dónde sale el 27 %?", [
      paso("Dividimos la carga entre la capacidad.", r`\tfrac{50{,}7}{40} = 1{,}27`),
      paso("Restamos 1 para ver el exceso.", r`1{,}27 - 1 = 0{,}27`),
    ], "La semana 5 pide un 27 % más de lo que hay.")],
    [8, duda("recom-roza", "¿Por qué WC200 se arregla con poco?", [
      paso("Restamos su capacidad a la carga de la semana 5.", r`80{,}9 - 80 = 0{,}9 \text{ h}`),
      paso("Vemos que menos de una hora se cubre con horas extra.", r`0{,}9 \text{ h extra}`),
    ], "Un exceso de menos de una hora no obliga a cambiar el plan.")],
  ]),
  // ── RCCP con capacidad que cambia ──────────────────────────────────────
  ejercicio(5, "rccp", [
    [1, duda("rccp-filas", "¿Por qué la carga es un producto de matrices?", [
      paso("Escribimos cada carga como horas por unidad por unidades, sumado en los productos.", r`\textstyle\sum_i \text{BoL}_{i,m}\,\text{MPS}_{i,t}`),
      paso("Vemos que es justo una fila por una columna.", r`\text{BoL}^{T} \cdot \text{MPS}`),
    ], "El producto de matrices hace todas esas sumas a la vez.")],
    [2, duda("rccp-ejemplo", "¿De dónde salen el 35, el 10 y el 20?", [
      paso("Leemos el MPS de la semana 3 de cada SKU.", r`35;\ 10;\ 20`),
      paso("Multiplicamos por sus horas en M1 y sumamos.", r`52{,}5 + 10 + 10 = 72{,}5`),
    ], "Es la fila de M1 por la columna de la semana 3.")],
    [3, duda("rccp-m2", "¿Por qué M2 tiene semanas con 0?", [
      paso("Miramos qué SKU pasan por M2.", r`\text{BoL}_{M_2}`),
      paso("Vemos que en esas semanas el MPS no tiene ninguno de ellos.", r`0`),
    ], "La carga solo aparece cuando se fabrica algo que pasa por la máquina.")],
    [4, duda("rccp-m4", "¿Por qué M4 está cargada casi todas las semanas?", [
      paso("Vemos que casi todos los SKU pasan por M4.", r`\text{BoL}_{M_4} > 0`),
      paso("Vemos que cualquier MPS le añade carga.", r`37{,}5;\ 7{,}5;\ 50;\ 30;\ 22{,}5`),
    ], "Una máquina común a muchos productos se carga en todas las semanas.")],
    [5, duda("rccp-51", "¿De dónde sale el 51 %?", [
      paso("Dividimos la carga entre la capacidad de esa semana.", r`\tfrac{72{,}5}{48} = 1{,}51`),
      paso("Restamos 1.", r`0{,}51`),
    ], "M1 necesita un 51 % más de horas en la semana 3.")],
    [6, duda("rccp-capacidad", "¿Por qué M4 tiene 32 h en la semana 1 y 44 en la 3?", [
      paso("Recordamos que la capacidad cambia con el calendario de cada semana.", r`C_1 = 32;\ C_3 = 44`),
      paso("Comparamos cada carga con la capacidad de su semana.", r`37{,}5 > 32;\ 50 > 44`),
    ], "Cada semana se compara con su propia capacidad.")],
    [7, duda("rccp-adelantar", "¿Por qué adelantar y no retrasar?", [
      paso("Vemos que la semana 2 tiene casi todas las máquinas libres.", r`5;\ 0;\ 0;\ 7{,}5`),
      paso("Vemos que retrasar haría llegar tarde los pedidos; adelantar solo crea algo de stock.", r`\text{adelantar} \Rightarrow \text{stock}`),
    ], "Adelantar a la semana 2 reparte la carga sin fallar entregas.")],
  ]),
];

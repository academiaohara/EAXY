import type { ExerciseDoubts } from "../doubts";
import { pcpDoubts, paso } from "./uni-pcp-comun";

/**
 * illi university; Planificación y Control de la Producción: dudas de alumno de cada ejercicio del cuaderno
 * `pcp2-ejercicios` (Tema 3, Planificación agregada; `ejercicios/uni-pcp/AgregadoApuntes.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */

const r = String.raw;
const { ejercicio, duda } = pcpDoubts("pcp2");

export const DUDAS_UNI_PCP2: ExerciseDoubts[] = [
  // ── Plan tabular con stock y subcontratación limitados ─────────────────
  ejercicio(0, "tabular", [
    [1, duda("tabular-formula", "¿Por qué dividimos entre 1000 y entre 500 por día?", [
      paso("Recordamos que un obrero hace 1000 piezas de repostería o 500 de precocinados al día.", r`1000 \cdot d_t;\quad 500 \cdot d_t`),
      paso("Dividimos lo que hay que hacer entre lo que hace un obrero en el mes.", r`W_t = \tfrac{R_t}{1000\,d_t} + \tfrac{\text{Pre}_t - S_{t-1}}{500\,d_t}`),
    ], "Cada fracción son los obreros que pide cada producto ese mes.")],
    [2, duda("tabular-sobran", "¿Por qué lo que sobra va a precocinados y no a repostería?", [
      paso("Leemos el enunciado: solo los precocinados se pueden guardar en stock.", r`S_t \text{ de precocinados}`),
      paso("Pasamos el sobrante de obreros a piezas de precocinados.", r`0{,}04 \cdot 500 \cdot 22 = 440`),
    ], "La repostería no se guarda; el tiempo que sobra se aprovecha para adelantar precocinados.")],
    [2, duda("tabular-falta", "¿Por qué se subcontrata repostería y no precocinados?", [
      paso("Leemos el enunciado: lo que se puede subcontratar es la repostería.", r`\text{subcontratación de repostería}`),
      paso("Pasamos los obreros que faltan a piezas de repostería.", r`0{,}08 \cdot 1000 \cdot 20 = 1600`),
    ], "La falta de plantilla se cubre subcontratando repostería, hasta su límite.")],
    [2, duda("tabular-no-servido", "¿Qué pasa con las 6660 piezas que no caben?", [
      paso("Calculamos la falta total en piezas de repostería.", r`1{,}14 \cdot 19\,000 = 21\,660`),
      paso("Restamos lo que admite la subcontratación.", r`21\,660 - 15\,000 = 6660`),
    ], "Esas piezas no se sirven y se pagan a 0,2 € cada una.")],
    [2, duda("tabular-abril", "¿De dónde sale el 0,5 de abril?", [
      paso("Vemos que abril pide 4,50 obreros y la plantilla es de 5.", r`5 - 4{,}50 = 0{,}5`),
      paso("Pasamos ese medio obrero a precocinados durante 22 días.", r`0{,}5 \cdot 500 \cdot 22 = 5500`),
    ], "Medio obrero libre produce 5500 precocinados para stock.")],
    [2, duda("tabular-tope", "¿Por qué el stock se queda en 10 000 si podría ser 13 530?", [
      paso("Calculamos lo que podría fabricarse para stock con los obreros libres.", r`S_5 = 13\,530`),
      paso("Aplicamos el límite de almacén del enunciado.", r`\min(10\,000;\ 13\,530) = 10\,000`),
    ], "El almacén no admite más de 10 000; el resto del tiempo se queda sin usar.")],
    [2, duda("tabular-junio", "¿Hace falta stock al final de junio?", [
      paso("Seguimos la misma regla: los obreros libres fabrican para stock.", r`W_6 = 3{,}56 < 5`),
      paso("Vemos que de nuevo se llena el almacén.", r`\min(10\,000;\ 14\,400) = 10\,000`),
    ], "El método tabular aplica la misma regla todos los meses, aunque sea el último.")],
    [3, duda("tabular-25940", "¿De dónde sale el 25 940 del stock?", [
      paso("Sumamos el stock de final de cada mes.", r`440 + 0 + 0 + 5500 + 10\,000 + 10\,000 = 25\,940`),
      paso("Multiplicamos por el coste de guardar una pieza un mes.", r`0{,}6 \cdot 25\,940 = 15\,564`),
    ], "Se paga el stock de cada mes, a 0,6 € la pieza.")],
    [4, duda("tabular-propia", "¿Por qué en marzo la repostería propia es 38 340?", [
      paso("Restamos a la demanda de marzo la falta total de piezas.", r`60\,000 - 21\,660 = 38\,340`),
      paso("Vemos que la falta se reparte entre subcontratado y no servido.", r`15\,000 + 6660 = 21\,660`),
    ], "La plantilla hace lo que puede; el resto se subcontrata o no se sirve.")],
    [4, duda("tabular-precocinados", "¿Por qué en enero se hacen 29 955 precocinados?", [
      paso("Sumamos lo que se necesita en enero y lo que va a stock.", r`29\,515 + 440 = 29\,955`),
      paso("Comprobamos con la fórmula de la producción.", r`\text{Pre}_1 - S_0 + S_1 = 29\,515 - 0 + 440`),
    ], "Se fabrica lo del mes más lo que se adelanta para stock.")],
  ]),
  // ── Taller que nivela y persigue ───────────────────────────────────────
  ejercicio(1, "taller", [
    [1, duda("taller-total", "¿Por qué sumamos los 70 pendientes y restamos los 20 finales?", [
      paso("Vemos que hay que reparar todo lo que llega y lo que ya esperaba.", r`9 \cdot 90 + 70 = 880`),
      paso("Restamos los 20 que se aceptan dejar al final.", r`880 - 20 = 860`),
    ], "Son los coches que hay que reparar en las nueve semanas.")],
    [2, duda("taller-turnos", "¿De dónde salen los 86 turnos?", [
      paso("Contamos los turnos de cada semana: 10 normalmente y 8 con fiesta.", r`7 \cdot 10 + 2 \cdot 8 = 86`),
      paso("Repartimos la producción por igual entre todos los turnos.", r`\tfrac{860}{86} = 10`),
    ], "Nivelar es hacer lo mismo en cada turno: 10 coches.")],
    [3, duda("taller-fiesta", "¿Por qué las semanas con fiesta hacen 80?", [
      paso("Contamos sus turnos: un día menos son dos turnos menos.", r`10 - 2 = 8`),
      paso("Multiplicamos por los coches de cada turno.", r`10 \cdot 8 = 80`),
    ], "Con la producción nivelada por turno, las semanas cortas hacen menos.")],
    [4, duda("taller-pendientes", "¿Por qué los pendientes suben en la semana 6?", [
      paso("Aplicamos el balance con su producción de 80.", r`B_6 = 40 + 90 - 80 = 50`),
      paso("Vemos que llegan más coches de los que se reparan.", r`90 > 80`),
    ], "En las semanas con fiesta se acumulan pendientes.")],
    [5, duda("taller-perseguir", "¿Qué significa perseguir aquí?", [
      paso("Fijamos el pendiente que queremos dejar cada semana.", r`B_{10} = 19`),
      paso("Calculamos lo que hay que reparar para llegar justo a él.", r`P_t = B_{t-1} + \text{llegan}_t - B_t`),
    ], "Perseguir es ajustar la producción de cada semana a lo que hace falta.")],
    [6, duda("taller-mecanicos", "¿Por qué salen tantos mecánicos como coches por turno?", [
      paso("Repartimos entre dos turnos: cada uno hace la mitad de los coches de la semana por turno.", r`\tfrac{\text{coches por turno}}{2} \text{ mecánicos por turno}`),
      paso("Sumamos los dos turnos.", r`2 \cdot \tfrac{c}{2} = c`),
    ], "Con 2 coches por mecánico y dos turnos, el número coincide.")],
    [7, duda("taller-coste", "¿Por qué solo se pagan los mecánicos por encima de 10?", [
      paso("Recordamos que la plantilla nivelada ya tenía 10 mecánicos.", r`14 - 10 = 4`),
      paso("Sumamos los mecánicos extra de cada semana.", r`4 + 3 + 4 + 4 = 15`),
    ], "Cada mecánico de más cuesta 1000 € a la semana.")],
  ]),
  // ── Viabilidad con lista de recursos ───────────────────────────────────
  ejercicio(2, "recursos", [
    [1, duda("recursos-media", "¿Qué es la unidad media de una línea?", [
      paso("Ponderamos cada familia por su peso en la línea.", r`\text{mix}_i`),
      paso("Sumamos el consumo de cada familia por ese peso.", r`u_k = \textstyle\sum_i \text{mix}_i \cdot h_{ik}`),
    ], "Es lo que consume, de media, una unidad agregada de la línea.")],
    [2, duda("recursos-subcontratada", "¿Por qué la familia subcontratada cuenta con 0?", [
      paso("Vemos que esa familia no pasa por nuestros recursos.", r`h_{ik} = 0`),
      paso("Mantenemos su peso en el mix, pero no suma carga.", r`\text{mix}_i \cdot 0 = 0`),
    ], "Lo subcontratado no consume horas propias.")],
    [3, duda("recursos-linea2", "¿Por qué la línea 2 consume tanta más mano de obra?", [
      paso("Comparamos las dos unidades medias.", r`1{,}2 > 0{,}34`),
      paso("Vemos que su mix lleva familias con muchas horas por unidad.", r`u_2 = \textstyle\sum \text{mix}_i\,h_{i}`),
    ], "Cada línea tiene su mix, y eso cambia mucho la carga por unidad.")],
    [4, duda("recursos-carga", "¿Cómo sale la carga de mano de obra?", [
      paso("Multiplicamos las unidades de cada línea por su consumo medio.", r`2500 \cdot 0{,}34 + 1250 \cdot 1{,}2`),
      paso("Sumamos.", r`850 + 1500 = 2350 \text{ h}`),
    ], "La carga total es la suma de lo que pide cada línea.")],
    [5, duda("recursos-extra", "¿Cómo sabemos que la mano de obra se arregla con horas extra?", [
      paso("Calculamos cuánto se pasa la carga.", r`2350 - 2000 = 350 \text{ h}`),
      paso("Lo comparamos con la capacidad: un 17,5 % más.", r`\tfrac{350}{2000} = 0{,}175`),
    ], "Un exceso moderado se cubre con horas extra; uno de más del triple, no.")],
    [6, duda("recursos-m2", "¿Por qué ni quitando una línea cabe en M2?", [
      paso("Calculamos lo que pide cada línea en M2 por separado.", r`2500 \cdot 0{,}14 = 350;\quad 1250 \cdot 0{,}3 = 375`),
      paso("Comparamos cada una con las 200 h disponibles.", r`350 > 200;\ 375 > 200`),
    ], "Cada línea sola ya supera M2: hay que conseguir capacidad o rehacer el plan.")],
  ]),
  // ── Modelo lineal del plan ─────────────────────────────────────────────
  ejercicio(3, "modelo", [
    [1, duda("modelo-2560", "¿De dónde sale el 2560?", [
      paso("Multiplicamos las horas de un mes por el salario por hora.", r`160 \cdot 16 = 2560`),
      paso("Lo aplicamos a cada trabajador de la plantilla.", r`2560\,W_t`),
    ], "Es el salario mensual de un trabajador.")],
    [2, duda("modelo-materiales", "¿Por qué los materiales van con lo fabricado y no con lo vendido?", [
      paso("Vemos que se paga el material al fabricar.", r`10\,PA_t + 15\,PB_t`),
      paso("Y vemos que lo subcontratado lleva su propio coste, sin material nuestro.", r`15\,CA_t + 25\,CB_t`),
    ], "El material se consume al producir, se venda ese mes o se guarde.")],
    [3, duda("modelo-balance", "¿Por qué la plantilla necesita un balance?", [
      paso("Vemos que la plantilla de un mes depende de la del anterior.", r`W_t = W_{t-1} + H_t - F_t`),
      paso("Partimos de los 10 trabajadores iniciales.", r`W_0 = 10`),
    ], "El balance enlaza los meses: se contrata o despide sobre la plantilla anterior.")],
    [4, duda("modelo-inventario", "¿Por qué fijamos el inventario final?", [
      paso("Leemos el enunciado: al final deben quedar 50 de A.", r`IA_6 = 50`),
      paso("Vemos que sin esa condición, el modelo vaciaría el almacén para ahorrar.", r`IA_6 = 0`),
    ], "El stock final evita que el plan deje la planta sin existencias.")],
    [5, duda("modelo-48", "¿De dónde sale el 48?", [
      paso("Calculamos el 30 % de las horas normales de un trabajador.", r`0{,}3 \cdot 160 = 48`),
      paso("Lo multiplicamos por los trabajadores de esa línea.", r`OA_t \le 48\,WA_t`),
    ], "Cada trabajador puede hacer como mucho 48 horas extra al mes.")],
    [6, duda("modelo-produccion", "¿Por qué la producción de A lleva un 3?", [
      paso("Leemos el enunciado: en una hora se hacen 3 unidades de A.", r`3 \text{ unidades/h}`),
      paso("Multiplicamos por todas las horas, normales y extra.", r`PA_t = 3\,(160\,WA_t + OA_t)`),
    ], "Producción es ritmo por horas trabajadas.")],
    [7, duda("modelo-intermedias", "¿Qué diferencia una variable intermedia de una de decisión?", [
      paso("Vemos que W, I y P se calculan con una igualdad a partir de otras.", r`W_t = W_{t-1} + H_t - F_t`),
      paso("Vemos que las de decisión las elige el modelo libremente.", r`H_t,\ F_t,\ WA_t,\ OA_t,\ CA_t`),
    ], "Las intermedias quedan fijadas en cuanto se deciden las demás.")],
    [8, duda("modelo-caza", "¿Cómo sabemos que es caza y no nivelación?", [
      paso("Miramos la plantilla: puede cambiar cada mes con contratos y despidos.", r`H_t,\ F_t \text{ libres}`),
      paso("Comparamos con nivelar, que mantendría la plantilla fija.", r`W_t = \text{cte}`),
    ], "Si la plantilla sigue a la demanda, la estrategia es de caza.")],
  ]),
];
